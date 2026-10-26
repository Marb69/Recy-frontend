import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="text-center py-16 px-6">
      <div class="flex justify-center mb-4">
        <div class="animate-spin rounded-full h-8 w-8 border-2 border-[#075340] border-t-transparent"></div>
      </div>
      <p class="text-[13px] text-[#687776]">{{ message }}</p>
    </div>
  `,
})
export class LoadingSpinnerComponent {
  @Input() message = 'Loading...';
}
