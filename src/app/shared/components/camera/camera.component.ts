import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-camera',
  imports: [],
  templateUrl: './camera.component.html',
  styleUrl: './camera.component.css',
})
export class CameraComponent implements OnDestroy {
  @Output() imageCaptured = new EventEmitter<File>();

  stream: MediaStream | null = null;
  videoElement: HTMLVideoElement | null = null;
  permissionDenied = false;
  cameraErrorMessage = '';
  cameraActive = false;

  startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      // Insecure context or unsupported browser — not a permission problem.
      this.permissionDenied = true;
      this.cameraErrorMessage = 'Camera access is unavailable in this browser context. Use Upload Photo instead.';
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => {
        this.stream = s;
        this.permissionDenied = false;
        this.cameraErrorMessage = '';
        this.cameraActive = true;
      })
      .catch((error: unknown) => {
        const name = error instanceof DOMException ? error.name : '';
        this.permissionDenied = true;
        this.cameraErrorMessage =
          name === 'NotFoundError' || name === 'OverconstrainedError'
            ? 'No camera was found on this device. Use Upload Photo instead.'
            : name === 'NotReadableError'
              ? 'The camera is being used by another app. Close it and try again, or use Upload Photo.'
              : name === 'NotAllowedError' || name === 'SecurityError'
                ? 'Camera permission denied. Allow camera access in your browser settings, or use Upload Photo.'
                : 'Could not open the camera. Use Upload Photo instead.';
        this.cameraActive = false;
      });
  }

  onVideoPlay(el: HTMLVideoElement) {
    this.videoElement = el;
    if (this.stream) el.srcObject = this.stream;
  }

  capture() {
    if (!this.videoElement || !this.stream) return;
    const canvas = document.createElement('canvas');
    canvas.width = this.videoElement.videoWidth || 640;
    canvas.height = this.videoElement.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(this.videoElement, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
      this.imageCaptured.emit(file);
      this.stopCamera();
    }, 'image/jpeg');
  }

  cancel() {
    this.stopCamera();
  }

  stopCamera() {
    this.cameraActive = false;
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  ngOnDestroy() {
    this.stopCamera();
  }
}
