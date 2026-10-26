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
  cameraActive = false;

  startCamera() {
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => {
        this.stream = s;
        this.permissionDenied = false;
        this.cameraActive = true;
      })
      .catch(() => {
        this.permissionDenied = true;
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
