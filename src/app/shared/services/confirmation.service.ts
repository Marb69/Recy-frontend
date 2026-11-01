import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ConfirmationOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info' | 'success';
  icon?: string;
}

export interface ConfirmationState {
  isOpen: boolean;
  options: ConfirmationOptions | null;
  isLoading: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ConfirmationService {
  private readonly stateSubject = new BehaviorSubject<ConfirmationState>({
    isOpen: false,
    options: null,
    isLoading: false,
  });

  private confirmCallback: (() => void) | null = null;
  private cancelCallback: (() => void) | null = null;

  readonly state$ = this.stateSubject.asObservable();

  confirm(options: ConfirmationOptions): Observable<boolean> {
    return new Observable((observer) => {
      this.stateSubject.next({
        isOpen: true,
        options,
        isLoading: false,
      });

      this.confirmCallback = () => {
        observer.next(true);
        observer.complete();
        this.close();
      };

      this.cancelCallback = () => {
        observer.next(false);
        observer.complete();
        this.close();
      };
    });
  }

  confirmAction(): void {
    this.confirmCallback?.();
  }

  cancel(): void {
    this.cancelCallback?.();
  }

  setLoading(loading: boolean): void {
    const current = this.stateSubject.value;
    this.stateSubject.next({
      ...current,
      isLoading: loading,
    });
  }

  close(): void {
    this.stateSubject.next({
      isOpen: false,
      options: null,
      isLoading: false,
    });
    this.confirmCallback = null;
    this.cancelCallback = null;
  }
}
