import { CurrencyPipe, DatePipe, DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IdentifyWasteNearbyStateService } from '../../services/identify-waste-nearby-state.service';
import { IdentifyJunkshop, NearbyJunkshopPrice } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from '../../components/route-map-modal/route-map-modal';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-identify-nearby-junkshops',
  imports: [RouterLink, DecimalPipe, CurrencyPipe, DatePipe, RouteMapModal, NgTemplateOutlet],
  templateUrl: './nearby-junkshops.html',
  styleUrl: './nearby-junkshops.css',
})
export class IdentifyNearbyJunkshops implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('carousel') private carousel?: ElementRef<HTMLDivElement>;
  @ViewChild('modalRoot') private modalRoot?: ElementRef<HTMLDivElement>;
  @ViewChild('dialog') private dialog?: ElementRef<HTMLElement>;
  @ViewChild('closeButton') private closeButton?: ElementRef<HTMLButtonElement>;

  @Input() modalMode = false;
  @Output() readonly close = new EventEmitter<void>();

  readonly state = inject(IdentifyWasteNearbyStateService);
  private readonly router = inject(Router);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly destroyRef = inject(DestroyRef);
  carouselIndex = 0;
  selectedShopId: number | null = null;
  routeModalOpen = false;
  private previouslyFocused: HTMLElement | null = null;
  private scrollLocks: Array<{ element: HTMLElement; overflowY: string }> = [];
  private touchStart: { x: number; y: number } | null = null;

  get material() { return this.state.result()?.matched_material ?? null; }
  get manualLocation(): string { return this.state.manualLocation(); }
  set manualLocation(value: string) { this.state.manualLocation.set(value); }

  ngOnInit(): void {
    const materialId = this.material?.id;
    if (!materialId) {
      if (this.modalMode) this.close.emit();
      else void this.router.navigateByUrl('/user/identify');
      return;
    }
    this.state.searchForMaterial(materialId);
    this.realtime.publicCatalogChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'junkshops' || change.resource === 'prices' || change.resource === 'materials') {
        this.state.searchForMaterial(materialId);
      }
    });
  }

  ngAfterViewInit(): void {
    if (!this.modalMode) return;
    const active = document.activeElement;
    this.previouslyFocused = active instanceof HTMLElement && active !== document.body ? active : null;
    this.lockBackgroundScroll();
    this.closeButton?.nativeElement.focus();
  }

  ngOnDestroy(): void {
    this.restoreBackgroundScroll();
    if (this.previouslyFocused && document.contains(this.previouslyFocused)) this.previouslyFocused.focus();
    this.previouslyFocused = null;
  }

  applyManualLocation(): void {
    this.state.applyManualLocation(this.manualLocation);
  }

  retry(): void {
    if (this.material) this.state.retry(this.material.id);
  }

  onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    this.touchStart = touch ? { x: touch.clientX, y: touch.clientY } : null;
  }

  onTouchEnd(event: TouchEvent): void {
    const start = this.touchStart;
    const touch = event.changedTouches[0];
    this.touchStart = null;
    if (!start || !touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    this.moveCarousel(deltaX < 0 ? 1 : -1);
  }

  moveCarousel(direction: -1 | 1): void {
    const element = this.carousel?.nativeElement;
    const count = this.state.shops().length;
    if (!element || count === 0) return;
    const nextIndex = Math.max(0, Math.min(count - 1, this.carouselIndex + direction));
    this.carouselIndex = nextIndex;
  }

  openRoute(shop: IdentifyJunkshop): void {
    if (!this.state.location()) return;
    this.selectedShopId = shop.id;
    this.routeModalOpen = true;
  }

  telHref(phone: string | null): string | null {
    return phone?.trim() ? `tel:${phone.replace(/[^\d+]/g, '')}` : null;
  }

  verifiedPrices(shop: IdentifyJunkshop): NearbyJunkshopPrice[] {
    const materialId = this.material?.id;
    return (shop.prices ?? []).filter((price) => price.material_id === materialId && price.is_verified);
  }

  priceExpired(price: NearbyJunkshopPrice): boolean {
    if (!price.valid_until) return false;
    const expiry = Date.parse(price.valid_until);
    return Number.isFinite(expiry) && expiry < Date.now();
  }

  routeStartLocation() { return this.state.location(); }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close.emit();
  }

  @HostListener('document:keydown.escape') onEscape(): void {
    if (this.modalMode && !this.routeModalOpen) this.close.emit();
  }

  @HostListener('document:keydown.tab', ['$event'])
  onTab(rawEvent: Event): void {
    if (!this.modalMode || this.routeModalOpen) return;
    const event = rawEvent as KeyboardEvent;
    const dialog = this.dialog?.nativeElement;
    if (!dialog) return;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )).filter((element) => !element.hasAttribute('disabled') && element.getClientRects().length > 0);
    if (!focusable.length) { event.preventDefault(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    const inside = active instanceof Node && dialog.contains(active);
    if (event.shiftKey) {
      if (!inside || active === first) { event.preventDefault(); last.focus(); }
    } else if (!inside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private lockBackgroundScroll(): void {
    const root = this.modalRoot?.nativeElement;
    if (!root) return;
    const lock = (element: HTMLElement) => {
      if (this.scrollLocks.some((entry) => entry.element === element)) return;
      this.scrollLocks.push({ element, overflowY: element.style.overflowY });
      element.style.overflowY = 'hidden';
    };
    let ancestor: HTMLElement | null = root.parentElement;
    while (ancestor && ancestor !== document.body) {
      const overflowY = getComputedStyle(ancestor).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll') lock(ancestor);
      ancestor = ancestor.parentElement;
    }
    lock(document.body);
  }

  private restoreBackgroundScroll(): void {
    for (const { element, overflowY } of this.scrollLocks.reverse()) element.style.overflowY = overflowY;
    this.scrollLocks = [];
  }
}
