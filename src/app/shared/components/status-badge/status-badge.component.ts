import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span 
      [class.bg-[#d4f7e8]]="isActive"
      [class.text-[#00714d]]="isActive"
      [class.bg-[#ffe8e8]]="!isActive"
      [class.text-[#c73830]]="!isActive"
      class="px-2 py-1 rounded-full text-[11px] font-semibold">
      {{ isActive ? 'Active' : 'Inactive' }}
    </span>
  `,
})
export class StatusBadgeComponent {
  @Input() isActive = false;
}
