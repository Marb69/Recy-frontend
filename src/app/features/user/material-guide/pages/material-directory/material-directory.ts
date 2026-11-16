import { Component, DestroyRef, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Subject, Subscription, debounceTime, distinctUntilChanged, finalize } from 'rxjs';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { GuideMaterial } from '../../models/material-guide.model';
import { MaterialGuideService } from '../../services/material-guide.service';
import { MaterialCategory } from '../../../../admin/material-management/model/material-category.model';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-material-directory',
  imports: [PaginationComponent],
  templateUrl: './material-directory.html',
  styleUrl: './material-directory.css',
})
export class MaterialDirectory {
  private readonly service = inject(MaterialGuideService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private changedMaterialId: number | null = null;
  private readonly searchInput = new Subject<string>();
  private request?: Subscription;
  private detailRequest?: Subscription;
  private returnFocusTo?: HTMLElement;

  @ViewChild('materialDialog') private materialDialog?: ElementRef<HTMLDialogElement>;
  @ViewChild('dialogClose') private dialogClose?: ElementRef<HTMLButtonElement>;

  readonly materials = signal<GuideMaterial[]>([]);
  readonly categories = signal<MaterialCategory[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly search = signal('');
  readonly category = signal('');
  readonly mobileCategoriesExpanded = signal(false);
  readonly sortBy = signal<'name' | 'category'>('name');
  readonly currentPage = signal(1);
  readonly pageSize = signal(10);
  readonly total = signal(0);
  readonly totalPages = signal(1);
  readonly sortedMaterials = computed(() => {
    const materials = [...this.materials()];
    if (this.sortBy() === 'category') {
      return materials.sort((a, b) => (a.category ?? '').localeCompare(b.category ?? '') || a.name.localeCompare(b.name));
    }
    return materials;
  });

  readonly detailOpen = signal(false);
  readonly selectedMaterial = signal<GuideMaterial | null>(null);
  readonly detailLoading = signal(false);
  readonly detailError = signal<string | null>(null);
  readonly guideFocus = signal(false);
  readonly recyclingGuideOpen = signal(false);

  constructor() {
    this.loadMaterials();
    this.service.getCategories().subscribe({ next: (categories) => this.categories.set(categories) });
    this.realtime.publicCatalogChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'materials') {
        this.changedMaterialId = change.id;
        this.loadMaterials();
      }
    });
    const searchSubscription = this.searchInput
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.search.set(value);
        this.currentPage.set(1);
        this.loadMaterials();
      });
    this.destroyRef.onDestroy(() => {
      searchSubscription.unsubscribe();
      this.request?.unsubscribe();
      this.detailRequest?.unsubscribe();
    });
  }

  onSearchInput(event: Event): void {
    this.searchInput.next((event.target as HTMLInputElement).value);
  }

  onCategorySelect(category: string): void {
    if (category === this.category()) return;
    this.category.set(category);
    this.currentPage.set(1);
    this.loadMaterials();
  }

  isSelectedCategoryOutsideInitialSet(): boolean {
    const selectedCategory = this.category();
    return !!selectedCategory && this.categories().findIndex((item) => item.name === selectedCategory) >= 3;
  }

  onSortChange(event: Event): void {
    this.sortBy.set((event.target as HTMLSelectElement).value as 'name' | 'category');
  }

  clearFilters(): void {
    this.searchInput.next('');
    this.search.set('');
    this.category.set('');
    this.sortBy.set('name');
    this.currentPage.set(1);
    this.loadMaterials();
  }

  changePage(page: number): void {
    this.currentPage.set(page);
    this.loadMaterials();
  }

  changePageSize(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadMaterials();
  }

  loadMaterials(): void {
    this.request?.unsubscribe();
    this.loading.set(true);
    this.error.set(null);
    this.request = this.service.getMaterials({
      search: this.search(),
      category: this.category(),
      page: this.currentPage(),
      per_page: this.pageSize(),
    }).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (response) => {
        this.materials.set(response.data ?? []);
        const selected = this.selectedMaterial();
        if (selected && selected.id === this.changedMaterialId) {
          const current = response.data?.find((item) => item.id === selected.id);
          if (current) {
            this.viewMaterial(current);
          } else {
            this.closeDetails();
          }
          this.changedMaterialId = null;
        }
        this.total.set(response.meta?.total ?? response.data?.length ?? 0);
        this.currentPage.set(response.meta?.current_page ?? this.currentPage());
        this.pageSize.set(response.meta?.per_page ?? this.pageSize());
        this.totalPages.set(response.meta?.last_page ?? 1);
      },
      error: (error: HttpErrorResponse) => {
        this.materials.set([]);
        this.total.set(0);
        this.totalPages.set(1);
        this.error.set(error.status === 0
          ? 'Unable to reach the material guide. Check your connection and try again.'
          : error.error?.message || 'Could not load materials. Please try again.');
      },
    });
  }

  viewMaterial(material: GuideMaterial, trigger?: HTMLElement, focusGuide = false): void {
    this.guideFocus.set(focusGuide);
    this.recyclingGuideOpen.set(false);
    this.selectedSlug = material.slug;
    if (trigger) {
      this.returnFocusTo = trigger;
    } else if (!this.returnFocusTo && document.activeElement instanceof HTMLElement) {
      this.returnFocusTo = document.activeElement;
    }
    this.detailRequest?.unsubscribe();
    this.detailOpen.set(true);
    this.selectedMaterial.set(null);
    this.detailError.set(null);
    this.detailLoading.set(true);
    this.detailRequest = this.service.getMaterial(material.slug)
      .pipe(finalize(() => this.detailLoading.set(false)))
      .subscribe({
        next: (detail) => this.selectedMaterial.set(detail),
        error: (error: HttpErrorResponse) => this.detailError.set(
          error.error?.message || 'Could not load this material guide. Please try again.',
        ),
      });
    setTimeout(() => {
      const dialog = this.materialDialog?.nativeElement;
      if (!this.detailOpen() || !dialog) return;
      if (!dialog.open) dialog.showModal();
      this.dialogClose?.nativeElement.focus();
      if (focusGuide) document.getElementById('material-recycling-guide')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  closeDetails(): void {
    const dialog = this.materialDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
      return;
    }
    this.onDialogClosed();
  }

  onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeDetails();
  }

  onDialogClosed(): void {
    this.detailOpen.set(false);
    this.guideFocus.set(false);
    this.recyclingGuideOpen.set(false);
    this.detailRequest?.unsubscribe();
    setTimeout(() => this.returnFocusTo?.focus());
  }

  retryDetails(): void {
    const material = this.materials().find((item) => item.slug === this.selectedSlug);
    if (material) this.viewMaterial(material);
  }

  private selectedSlug: string | null = null;

  categoryLabel(category: string | null): string {
    return this.categories().find((item) => item.name === category)?.name ?? category ?? 'Uncategorized';
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }

}
