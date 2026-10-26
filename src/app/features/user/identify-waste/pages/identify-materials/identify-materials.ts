import { Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription, finalize } from 'rxjs';
import { RouterLink } from '@angular/router';
import { CameraComponent } from '../../../../../shared/components/camera/camera.component';
import { IdentificationErrorResponse, IdentificationResult } from '../../models/identification-result.model';
import { IdentifyWasteService } from '../../services/identify-waste.service';

@Component({
  selector: 'app-identify-materials',
  imports: [RouterLink, CameraComponent, DecimalPipe],
  templateUrl: './identify-materials.html',
  styleUrl: './identify-materials.css',
})
export class IdentifyMaterials implements OnDestroy {
  @ViewChild('fileInput') private fileInput?: ElementRef<HTMLInputElement>;

  private readonly identifyWaste = inject(IdentifyWasteService);
  private identifyRequest?: Subscription;
  uploadedFile: File | null = null;
  uploadPreviewUrl: string | null = null;
  uploadError: string | null = null;
  identificationMessage: string | null = null;
  result: IdentificationResult | null = null;
  identifying = false;
  isDraggingFile = false;

  onImageCaptured(file: File) {
    this.validateAndSet(file);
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
    this.uploadError = null;
    this.identificationMessage = null;
    this.identifyRequest?.unsubscribe();
    this.identifying = false;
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
    this.uploadedFile = file;
    this.uploadPreviewUrl = URL.createObjectURL(file);
  }

  identify() {
    if (!this.uploadedFile || this.identifying) return;
    this.identifying = true;
    this.uploadError = null;
    this.identificationMessage = null;
    this.identifyRequest = this.identifyWaste.identify(this.uploadedFile)
      .pipe(finalize(() => this.identifying = false))
      .subscribe({
        next: (response) => {
          this.result = response.data;
          this.identificationMessage = response.message ?? null;
        },
        error: (error: unknown) => {
          const payload = error instanceof HttpErrorResponse
            ? error.error as IdentificationErrorResponse | null
            : null;
          this.uploadError = payload?.errors?.['image']?.[0]
            || payload?.message
            || (error instanceof Error ? error.message : '')
            || 'Could not identify this image. Please try again.';
        },
      });
  }

  clearUpload() {
    this.identifyRequest?.unsubscribe();
    this.identifying = false;
    this.uploadedFile = null;
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.uploadPreviewUrl = null;
    this.uploadError = null;
    this.identificationMessage = null;
    this.result = null;
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  ngOnDestroy(): void {
    this.identifyRequest?.unsubscribe();
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
  }
}
