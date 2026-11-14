import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription, finalize } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { CameraComponent } from '../../../../../shared/components/camera/camera.component';
import { IdentificationErrorResponse, IdentificationResult, IdentifiedMaterial } from '../../models/identification-result.model';
import { IdentifyWasteService } from '../../services/identify-waste.service';
import { IdentifyJunkshop, JunkshopSearchLocation, NearbyJunkshopPrice } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from '../../components/route-map-modal/route-map-modal';
import { IdentifyWasteNearbyStateService } from '../../services/identify-waste-nearby-state.service';
import { IdentificationReportService } from '../../services/identification-report.service';
import { ReportMaterial } from '../../models/identification-report.model';
import { NotificationService } from '../../../../../shared/services/notification.service';

@Component({
  selector: 'app-identify-materials',
  imports: [RouterLink, CameraComponent, DecimalPipe, CurrencyPipe, DatePipe, RouteMapModal],
  templateUrl: './identify-materials.html',
  styleUrl: './identify-materials.css',
})
export class IdentifyMaterials implements OnInit, OnDestroy {
  /**
   * Sentence wording that exposes internal identification details — AI model
   * names and model-scoring explanations — and must never reach the card.
   * The backend composes these sentences; the card strips them client-side.
   */
  private static readonly TECHNICAL_DETAIL =
    /mobilenet|gemini|gpt|claude|resnet|efficientnet|yolo|neural network|deep learning|model score|\bmodel\b|classified by|softmax|logits?|top[-\s]?candidate/i;

  @ViewChild('fileInput') private fileInput?: ElementRef<HTMLInputElement>;
  @ViewChild('identificationResultCard') private identificationResultCard?: ElementRef<HTMLElement>;
  @ViewChild('reportDialog') private reportDialog?: ElementRef<HTMLDialogElement>;

  private readonly identifyWaste = inject(IdentifyWasteService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly nearbyState = inject(IdentifyWasteNearbyStateService);
  private readonly router = inject(Router);
  private readonly reportService = inject(IdentificationReportService);
  private readonly notifications = inject(NotificationService);
  private identifyRequest?: Subscription;
  private reportCatalogRequest?: Subscription;
  private reportSubmitRequest?: Subscription;
  uploadedFile: File | null = null;
  uploadPreviewUrl: string | null = null;
  uploadError: string | null = null;
  identificationMessage: string | null = null;
  result: IdentificationResult | null = null;
  identifying = false;
  isDraggingFile = false;
  cameraOpen = false;
  selectedShopId: number | null = null;
  routeModalOpen = false;
  /** Set when the matched material image fails to load. */
  matchedImageBroken = false;
  reportScan: IdentificationResult | null = null;
  reportMaterials: ReportMaterial[] = [];
  selectedCorrectMaterialId: number | null = null;
  reportComments = '';
  reportError: string | null = null;
  reportLoadingMaterials = false;
  submittingReport = false;
  reportedScanId: number | null = null;

  get nearbyShops(): IdentifyJunkshop[] { return this.nearbyState.shops(); }
  get nearbyLoading(): boolean { return this.nearbyState.nearbyLoading(); }
  get nearbyError(): string | null { return this.nearbyState.nearbyError(); }
  get nearbySearched(): boolean { return this.nearbyState.nearbySearched(); }
  get nearbyLocationMessage(): string | null { return this.nearbyState.locationMessage(); }
  get manualLocation(): string { return this.nearbyState.manualLocation(); }
  set manualLocation(value: string) { this.nearbyState.manualLocation.set(value); }

  ngOnInit(): void {
    this.result = this.nearbyState.result();
  }

  onImageCaptured(file: File) {
    this.validateAndSet(file);
  }

  onCameraStateChange(open: boolean): void {
    this.cameraOpen = open;
    this.changeDetector.markForCheck();
  }


  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.validateAndSet(input.files[0]);
    }
    input.value = '';
  }

  onFileDrop(event: DragEvent) {
    event.preventDefault();
    this.isDraggingFile = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) this.validateAndSet(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDraggingFile = true;
  }

  onDragLeave(event: DragEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
      this.isDraggingFile = false;
    }
  }

  validateAndSet(file: File) {
    // Do not cancel an in-flight request: the server may still finish it, and
    // allowing another scan here could create overlapping identify requests.
    if (this.identifying) {
      this.uploadError = 'Please wait for the current identification to finish before changing the image.';
      return;
    }

    this.uploadError = null;
    this.identificationMessage = null;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      this.uploadError = 'Only JPG, PNG, WEBP allowed.';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.uploadError = 'Max 5 MB.';
      return;
    }
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.result = null;
    this.reportedScanId = null;
    this.matchedImageBroken = false;
    this.resetNearby();
    this.nearbyState.setResult(null);
    this.uploadedFile = file;
    this.uploadPreviewUrl = URL.createObjectURL(file);
  }

  identify() {
    if (!this.uploadedFile || this.identifying || this.identifyRequest?.closed === false) return;
    this.identifying = true;
    this.uploadError = null;
    this.identificationMessage = null;
    this.identifyRequest = this.identifyWaste.identify(this.uploadedFile)
      .pipe(finalize(() => {
        this.identifying = false;
        this.changeDetector.markForCheck();
      }))
      .subscribe({
        next: (response) => {
          this.identificationMessage = response.message ?? null;
          // The backend already resolved the catalog match (or returned
          // candidates for confirmation), so the result is used as-is.
          this.result = response.data;
          this.reportedScanId = null;
          this.nearbyState.setResult(response.data);
          this.matchedImageBroken = false;
          if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
            this.changeDetector.detectChanges();
            requestAnimationFrame(() => requestAnimationFrame(() => {
              this.identificationResultCard?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }));
          }
          // Nearby shops are not automatically searched after identification.
        },
        error: (error: unknown) => {
          const httpError = error instanceof HttpErrorResponse ? error : null;
          const payload = httpError?.error && typeof httpError.error === 'object'
            ? httpError.error as IdentificationErrorResponse
            : null;
          this.uploadError = payload?.errors?.['image']?.[0]
            || (httpError?.status === 0
              ? 'Could not reach the identification service. Check your connection and try again.'
              : httpError?.status === 502 || httpError?.status === 504
                ? 'The image identification service is temporarily unavailable. Please try again.'
                : '')
            || payload?.message
            || (error instanceof Error ? error.message : '')
            || 'Could not identify this image. Please try again.';
        },
      });
  }

  clearUpload() {
    if (this.identifying) {
      this.uploadError = 'Please wait for the current identification to finish before removing the image.';
      return;
    }
    this.identifyRequest?.unsubscribe();
    this.identifying = false;
    this.uploadedFile = null;
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.uploadPreviewUrl = null;
    this.uploadError = null;
    this.identificationMessage = null;
    this.result = null;
    this.reportedScanId = null;
    this.matchedImageBroken = false;
    this.resetNearby();
    this.nearbyState.setResult(null);
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  /**
   * Applies the guidance of a confirmed candidate when several active catalog
   * materials matched the scan, so no ambiguous match is picked arbitrarily.
   */
  selectCandidate(candidate: IdentifiedMaterial): void {
    if (!this.result) return;
    this.result = {
      ...this.result,
      matched_material: candidate,
      reuse_suggestions: candidate.reuse_suggestions ?? [],
      disposal_guidance: candidate.disposal_guidance ?? [],
      safety_warnings: candidate.safety_warnings ?? [],
      catalog_candidates: [],
    };
    this.matchedImageBroken = false;
    this.resetNearby();
    this.nearbyState.setResult(this.result);
    this.changeDetector.markForCheck();
    this.nearbyState.searchForMaterial(candidate.id);
  }

  /** Returns to the candidate picker, dropping the confirmed match. */
  clearMaterialMatch(): void {
    if (!this.result) return;
    this.result = { ...this.result, matched_material: null };
    this.matchedImageBroken = false;
    this.resetNearby();
    this.nearbyState.setResult(this.result);
    this.changeDetector.markForCheck();
  }

  openReportDialog(scan: IdentificationResult): void {
    if (this.reportedScanId === scan.id || this.submittingReport) return;
    this.reportScan = scan;
    this.selectedCorrectMaterialId = null;
    this.reportComments = '';
    this.reportError = null;
    this.reportMaterials = [];
    this.reportLoadingMaterials = true;
    this.reportDialog?.nativeElement.showModal();
    this.reportCatalogRequest?.unsubscribe();
    this.reportCatalogRequest = this.reportService.getCatalog().subscribe({
      next: (materials) => {
        this.reportMaterials = materials;
        this.reportLoadingMaterials = false;
      },
      error: () => {
        this.reportLoadingMaterials = false;
        this.reportError = 'We could not load the material catalog. Close this window and try again.';
      },
    });
  }

  closeReportDialog(): void {
    if (this.submittingReport) return;
    this.reportCatalogRequest?.unsubscribe();
    this.reportDialog?.nativeElement.close();
    this.reportError = null;
  }

  onCorrectMaterialChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCorrectMaterialId = value ? Number(value) : null;
    this.reportError = null;
  }

  onReportCommentsChange(event: Event): void {
    this.reportComments = (event.target as HTMLTextAreaElement).value;
  }

  submitIdentificationReport(event: Event): void {
    event.preventDefault();
    const scan = this.reportScan;
    if (!scan || !this.selectedCorrectMaterialId || this.submittingReport) {
      this.reportError = 'Choose the correct material before submitting.';
      return;
    }

    this.submittingReport = true;
    this.reportError = null;
    this.reportSubmitRequest = this.reportService.submit({
      scan_id: scan.id,
      correct_material_id: this.selectedCorrectMaterialId,
      comments: this.reportComments.trim() || null,
    }).pipe(finalize(() => this.submittingReport = false)).subscribe({
      next: (response) => {
        this.reportedScanId = scan.id;
        this.notifications.success(response.message || 'Your report was submitted for review.');
        this.reportDialog?.nativeElement.close();
        this.reportError = null;
      },
      error: (error: unknown) => {
        const httpError = error instanceof HttpErrorResponse ? error : null;
        const message = httpError?.error?.message;
        if (httpError?.status === 409) {
          this.reportedScanId = scan.id;
          this.reportError = 'A report has already been submitted for this identification result.';
        } else {
          this.reportError = typeof message === 'string'
            ? message
            : 'We could not submit your report. Please try again.';
        }
      },
    });
  }

  openNearbyJunkshops(): void {
    const materialId = this.result?.matched_material?.id;
    if (!materialId) return;
    this.nearbyState.setResult(this.result);
    this.nearbyState.searchForMaterial(materialId);
    void this.router.navigateByUrl('/user/identify/nearby');
  }

  /**
   * The current result only when it carries an identification payload the card
   * can render, so a missing or malformed payload falls back to the friendly
   * "unable to identify" message instead of an empty or broken section.
   */
  identificationResult(): IdentificationResult | null {
    const result = this.result;
    return result && result.identification && typeof result.identification === 'object'
      ? result
      : null;
  }

  /** Trimmed text for non-empty strings; null for missing, empty, or other types. */
  safeText(value: unknown): string | null {
    return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
  }

  /** Catalog candidates as a safe list, even when the payload omits them. */
  catalogCandidates(result: IdentificationResult | null): IdentifiedMaterial[] {
    return Array.isArray(result?.catalog_candidates) ? result.catalog_candidates : [];
  }

  /**
   * Confidence as a whole-number percentage, or null when the score is missing,
   * not a number, or outside the valid 0–1 range, so the badge is hidden rather
   * than showing an empty or invalid value.
   */
  confidencePercent(identification: unknown): number | null {
    const confidence = (identification as { confidence?: unknown } | null | undefined)?.confidence;
    if (
      typeof confidence !== 'number'
      || !Number.isFinite(confidence)
      || confidence < 0
      || confidence > 1
    ) {
      return null;
    }
    return Math.round(confidence * 100);
  }

  /**
   * Detected material description with internal model wording removed
   * (model names and score explanations never reach the card), or null when
   * nothing user-facing remains so the template shows its fallback notice.
   */
  identificationDescription(value: unknown): string | null {
    const text = this.safeText(value);
    if (!text) return null;

    const readable = text
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence.length > 0 && !IdentifyMaterials.TECHNICAL_DETAIL.test(sentence))
      .join(' ');

    return readable.length > 0 ? readable : null;
  }

  /** True when any guidance list holds at least one entry. */
  hasGuidance(): boolean {
    const result = this.result;
    if (!result) return false;
    return this.hasEntries(result.reuse_suggestions)
      || this.hasEntries(result.disposal_guidance)
      || this.hasEntries(result.safety_warnings);
  }

  hasEntries(value: unknown): boolean {
    return Array.isArray(value) && value.some((entry) => typeof entry === 'string' && entry.trim().length > 0);
  }

  guidanceItems(value: unknown): string[] {
    return Array.isArray(value)
      ? value.filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
      : [];
  }

  /**
   * Material description text, falling back to the "no description" notice so
   * a missing description never renders as an empty section.
   */
  materialDescription(value: unknown): string {
    return this.safeText(value) ?? 'No description is available for this material yet.';
  }

  /** Falls back to the placeholder when the matched material image fails. */
  onMatchedImageError(): void {
    this.matchedImageBroken = true;
  }


  useCurrentLocation(): void {
    const materialId = this.result?.matched_material?.id;
    if (materialId) this.nearbyState.searchForMaterial(materialId);
  }

  applyManualLocation(): void {
    this.nearbyState.applyManualLocation(this.manualLocation);
  }

  retryNearby(): void {
    const materialId = this.result?.matched_material?.id;
    if (materialId) this.nearbyState.retry(materialId);
  }

  openRoute(shop: IdentifyJunkshop): void {
    if (!this.nearbyState.location()) return;
    this.selectedShopId = shop.id;
    this.routeModalOpen = true;
  }

  trackShop(_index: number, shop: IdentifyJunkshop): number { return shop.id; }

  get routeStartLocation(): JunkshopSearchLocation | null { return this.nearbyState.location(); }

  verifiedPrices(shop: IdentifyJunkshop) {
    const materialId = this.result?.matched_material?.id;
    return (shop.prices ?? []).filter((price) => price.material_id === materialId && price.is_verified);
  }

  /** True when a verified price's validity window has already passed. */
  priceExpired(price: NearbyJunkshopPrice): boolean {
    if (!price.valid_until) return false;
    const expiry = Date.parse(price.valid_until);
    return Number.isFinite(expiry) && expiry < Date.now();
  }

  /** Deep-link to Google Maps turn-by-turn directions for this shop, or null when coordinates are missing. */
  mapsUrl(shop: IdentifyJunkshop): string | null {
    if (shop.latitude === null || shop.longitude === null) return null;
    const latitude = Number(shop.latitude);
    const longitude = Number(shop.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
  }

  /** `tel:` href with formatting stripped so phone apps recognize the number; null when absent. */
  telHref(phone: string | null): string | null {
    if (!phone || !phone.trim()) return null;
    return 'tel:' + phone.replace(/[^\d+]/g, '');
  }

  /** Clicking the drop zone body opens the file picker; clicks on its controls are left alone. */
  onZoneClick(event: MouseEvent): void {
    if (this.cameraOpen) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, label, input, a, app-camera')) return;
    this.fileInput?.nativeElement.click();
  }

  private resetNearby(): void {
    this.nearbyState.clearNearby();
    this.selectedShopId = null;
    this.routeModalOpen = false;
  }

  ngOnDestroy(): void {
    this.identifyRequest?.unsubscribe();
    this.reportCatalogRequest?.unsubscribe();
    this.reportSubmitRequest?.unsubscribe();
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
  }
}
