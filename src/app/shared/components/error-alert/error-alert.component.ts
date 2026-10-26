import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-center py-16 px-6">
      <p class="text-[13px] font-semibold text-[#b03030] mb-3">{{ message }}</p>
      <button 
        *ngIf="showRetry"
        (click)="retry.emit()"
        class="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-4 py-2 hover:bg-[#f4f7f9] transition-colors">
        Retry
      </button>
    </div>
  `,
})
export class ErrorAlertComponent {
  @Input() message = 'An error occurred. Please try again.';
  @Input() showRetry = true;
  @Output() retry = new EventEmitter<void>();
}
