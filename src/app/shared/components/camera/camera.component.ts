import { ChangeDetectorRef, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild, inject } from '@angular/core';

@Component({
  selector: 'app-camera',
  imports: [],
  templateUrl: './camera.component.html',
  styleUrl: './camera.component.css',
})
export class CameraComponent implements OnDestroy {
  private readonly changeDetector = inject(ChangeDetectorRef);
  @Output() imageCaptured = new EventEmitter<File>();
  @Output() cameraStateChange = new EventEmitter<boolean>();
  private videoElement?: HTMLVideoElement;
  @ViewChild('videoEl') set videoRef(ref: ElementRef<HTMLVideoElement> | undefined) {
    this.videoElement = ref?.nativeElement;
    if (this.videoElement && this.stream) {
      this.videoElement.srcObject = this.stream;
      void Promise.resolve(this.videoElement.play()).catch(() => this.fail('Could not start the camera preview. Please try again or use Upload Photo.'));
    }
  }
  @ViewChild('galleryInput') private galleryInput?: ElementRef<HTMLInputElement>;

  stream: MediaStream | null = null;
  capturedFile: File | null = null;
  capturedPreviewUrl: string | null = null;
  permissionDenied = false;
  cameraErrorMessage = '';
  cameraState: 'idle' | 'camera' | 'captured' = 'idle';
  capturing = false;
  rearCamera = true;
  private requestId = 0;
  private captureId = 0;

  async startCamera(): Promise<void> {
    const mediaDevices = typeof navigator !== 'undefined' ? navigator.mediaDevices : undefined;
    if (!mediaDevices?.getUserMedia) {
      this.fail('Camera access is unavailable in this browser context. Use Upload Photo instead.');
      return;
    }

    this.stopStream();
    const requestId = ++this.requestId;
    this.permissionDenied = false;
    this.cameraErrorMessage = '';
    this.cameraState = 'camera';
    this.cameraStateChange.emit(true);

    try {
      const stream = await mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: this.rearCamera ? 'environment' : 'user' } },
      });
      if (requestId !== this.requestId) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      this.stream = stream;
      // The conditional template can create the video after this permission
      // promise resolves. The ViewChild setter attaches the stream in that case.
      const video = this.videoElement;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
    } catch (error: unknown) {
      if (requestId !== this.requestId) return;
      const name = error instanceof DOMException ? error.name : '';
      const message = name === 'NotFoundError' || name === 'OverconstrainedError'
        ? 'No camera was found on this device. Use Upload Photo instead.'
        : name === 'NotReadableError'
          ? 'The camera is being used by another app. Close it and try again, or use Upload Photo.'
          : name === 'NotAllowedError' || name === 'SecurityError'
            ? 'Camera permission denied. Allow camera access in your browser settings, or use Upload Photo.'
            : 'Could not open the camera. Check camera access and try again, or use Upload Photo.';
      this.fail(message);
    }
  }

  async switchCamera(): Promise<void> {
    this.rearCamera = !this.rearCamera;
    await this.startCamera();
  }

  capture(): void {
    const video = this.videoElement;
    if (this.capturing || this.cameraState !== 'camera' || !video || !this.stream) return;
    if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !video.videoWidth || !video.videoHeight) {
      this.cameraErrorMessage = 'The camera is still starting. Wait for the live preview, then try again.';
      this.changeDetector.detectChanges();
      return;
    }
    this.capturing = true;
    const captureId = ++this.captureId;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) {
      this.capturing = false;
      this.cameraErrorMessage = 'The photo could not be captured. Please try again.';
      this.changeDetector.detectChanges();
      return;
    }
    try {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
    } catch {
      this.capturing = false;
      this.cameraErrorMessage = 'The photo could not be captured. Please try again.';
      this.changeDetector.detectChanges();
      return;
    }
    canvas.toBlob((blob) => {
      if (captureId !== this.captureId || this.cameraState !== 'camera') return;
      if (!blob) {
        this.capturing = false;
        this.cameraErrorMessage = 'The photo could not be captured. Please try again.';
        this.changeDetector.detectChanges();
        return;
      }
      try {
        const file = new File([blob], 'capture.jpg', { type: blob.type || 'image/jpeg' });
        const previewUrl = URL.createObjectURL(file);
        this.releaseCapturedPreview();
        this.capturedFile = file;
        this.capturedPreviewUrl = previewUrl;
        this.cameraState = 'captured';
        this.cameraErrorMessage = '';
        this.capturing = false;
        // toBlob can complete outside Angular's normal event turn. Render the
        // independent image preview before detaching the live stream.
        this.changeDetector.detectChanges();
        this.stopStream();
      } catch {
        this.capturing = false;
        this.cameraErrorMessage = 'The photo could not be saved. Please try again.';
        this.changeDetector.detectChanges();
      }
    }, 'image/jpeg', 0.92);
  }

  retake(): void {
    this.releaseCapturedPreview();
    this.capturedFile = null;
    this.cameraState = 'camera';
    void this.startCamera();
  }

  usePhoto(): void {
    if (!this.capturedFile) return;
    this.imageCaptured.emit(this.capturedFile);
    this.releaseCapturedPreview();
    this.capturedFile = null;
    this.cameraState = 'idle';
    this.cameraStateChange.emit(false);
  }

  openGallery(): void {
    this.galleryInput?.nativeElement.click();
  }

  onGallerySelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.cancel();
    this.imageCaptured.emit(file);
  }

  cancel(): void {
    ++this.requestId;
    ++this.captureId;
    this.capturing = false;
    this.stopStream();
    this.releaseCapturedPreview();
    this.capturedFile = null;
    this.cameraState = 'idle';
    this.permissionDenied = false;
    this.cameraErrorMessage = '';
    this.cameraStateChange.emit(false);
  }

  private fail(message: string): void {
    this.stopStream();
    this.cameraState = 'idle';
    this.permissionDenied = true;
    this.cameraErrorMessage = message;
    this.cameraStateChange.emit(false);
  }

  private stopStream(): void {
    const video = this.videoElement;
    if (video) video.srcObject = null;
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
  }

  private releaseCapturedPreview(): void {
    if (this.capturedPreviewUrl) URL.revokeObjectURL(this.capturedPreviewUrl);
    this.capturedPreviewUrl = null;
  }

  ngOnDestroy(): void {
    ++this.requestId;
    ++this.captureId;
    this.capturing = false;
    this.stopStream();
    this.releaseCapturedPreview();
  }
}
