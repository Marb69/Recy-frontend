import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IdentifyWasteNearbyStateService } from '../../services/identify-waste-nearby-state.service';
import { IdentifyJunkshop, NearbyJunkshopPrice } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from '../../components/route-map-modal/route-map-modal';

@Component({
  selector: 'app-identify-nearby-junkshops',
  imports: [RouterLink, DecimalPipe, CurrencyPipe, DatePipe, RouteMapModal],
  templateUrl: './nearby-junkshops.html',
  styleUrl: './nearby-junkshops.css',
})
export class IdentifyNearbyJunkshops implements OnInit {
  @ViewChild('carousel') private carousel?: ElementRef<HTMLDivElement>;

  readonly state = inject(IdentifyWasteNearbyStateService);
  private readonly router = inject(Router);
  carouselIndex = 0;
  selectedShopId: number | null = null;
  routeModalOpen = false;

  get material() { return this.state.result()?.matched_material ?? null; }
  get manualLocation(): string { return this.state.manualLocation(); }
  set manualLocation(value: string) { this.state.manualLocation.set(value); }

  ngOnInit(): void {
    const materialId = this.material?.id;
    if (!materialId) {
      void this.router.navigateByUrl('/user/identify');
      return;
    }
    this.state.searchForMaterial(materialId);
  }

  applyManualLocation(): void {
    this.state.applyManualLocation(this.manualLocation);
  }

  retry(): void {
    if (this.material) this.state.retry(this.material.id);
  }

  onCarouselScroll(event: Event): void {
    const element = event.target as HTMLDivElement;
    const cardStep = this.carouselStep(element);
    if (cardStep > 0) this.carouselIndex = Math.round(element.scrollLeft / cardStep);
  }

  moveCarousel(direction: -1 | 1): void {
    const element = this.carousel?.nativeElement;
    const count = this.state.shops().length;
    if (!element || count === 0) return;
    const nextIndex = Math.max(0, Math.min(count - 1, this.carouselIndex + direction));
    element.scrollTo({ left: this.carouselStep(element) * nextIndex, behavior: 'smooth' });
  }

  private carouselStep(element: HTMLDivElement): number {
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    return element.clientWidth + gap;
  }

  openRoute(shop: IdentifyJunkshop): void {
    if (!this.state.location()) return;
    this.selectedShopId = shop.id;
    this.routeModalOpen = true;
  }

  mapsUrl(shop: IdentifyJunkshop): string | null {
    if (shop.latitude === null || shop.longitude === null) return null;
    const latitude = Number(shop.latitude);
    const longitude = Number(shop.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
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
}
