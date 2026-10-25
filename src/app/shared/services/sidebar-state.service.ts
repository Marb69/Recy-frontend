import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SidebarStateService {
  private open$ = new BehaviorSubject<boolean>(false);
  isOpen = this.open$.asObservable();

  toggle() {
    this.open$.next(!this.open$.value);
  }

  openSidebar() {
    this.open$.next(true);
  }

  closeSidebar() {
    this.open$.next(false);
  }
}
