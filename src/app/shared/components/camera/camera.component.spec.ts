import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { CameraComponent } from './camera.component';

describe('CameraComponent capture flow', () => {
  let fixture: ComponentFixture<CameraComponent>;
  let component: CameraComponent;
  let stoppedTracks: number;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CameraComponent] }).compileComponents();
    fixture = TestBed.createComponent(CameraComponent);
    component = fixture.componentInstance;
    stoppedTracks = 0;
  });

  afterEach(() => vi.restoreAllMocks());

  it('shows one captured frame immediately, then supports retake and Use Photo', async () => {
    const track = { stop: vi.fn(() => stoppedTracks++) };
    const stream = { getTracks: () => [track] } as unknown as MediaStream;
    component.stream = stream;
    component.cameraState = 'camera';
    fixture.detectChanges(false);

    const video = fixture.nativeElement.querySelector('video') as HTMLVideoElement;
    Object.defineProperties(video, {
      videoWidth: { configurable: true, value: 1280 },
      videoHeight: { configurable: true, value: 720 },
      readyState: { configurable: true, value: HTMLMediaElement.HAVE_CURRENT_DATA },
    });
    Object.defineProperty(video, 'srcObject', { configurable: true, writable: true, value: stream });
    const drawImage = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((callback) => {
      callback(new Blob(['captured-frame'], { type: 'image/jpeg' }));
    });
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:captured-photo');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);

    component.capture();
    fixture.detectChanges(false);

    expect(component.cameraState).toBe('captured');
    expect(component.capturedFile?.type).toBe('image/jpeg');
    expect(drawImage).toHaveBeenCalledWith(video, 0, 0, 1280, 720);
    expect(component.capturedPreviewUrl).toBe('blob:captured-photo');
    expect(fixture.nativeElement.querySelector('img')?.getAttribute('src')).toBe('blob:captured-photo');
    expect(fixture.nativeElement.querySelector('video')).toBeNull();
    expect(stoppedTracks).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Retake');
    expect(fixture.nativeElement.textContent).toContain('Use Photo');

    const mediaDevices = { getUserMedia: vi.fn().mockResolvedValue(stream) };
    vi.stubGlobal('navigator', { ...navigator, mediaDevices });
    component.retake();
    fixture.detectChanges(false);
    await fixture.whenStable();
    fixture.detectChanges(false);
    expect(component.cameraState).toBe('camera');
    component.cancel();
    component.capturedFile = new File(['captured-frame'], 'capture.jpg', { type: 'image/jpeg' });
    component.capturedPreviewUrl = 'blob:captured-photo';
    component.cameraState = 'captured';

    const emitted: File[] = [];
    component.imageCaptured.subscribe((file) => emitted.push(file));
    component.usePhoto();
    expect(emitted).toHaveLength(1);
    expect(emitted[0].name).toBe('capture.jpg');
    expect(component.cameraState).toBe('idle');
  });
});
