
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Junkshop } from '../../models/junkshop.model';

@Component({
  selector: 'app-junkshop-network-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './junkshop-network-summary.html',
})
export class JunkshopNetworkSummary {
  @Input() junkshops: Junkshop[] = [];
  @Input() total = 0;
  @Input() loading = false;
  @Input() error = '';

  @Output() retry = new EventEmitter<void>();

  onRetry(): void {
    this.retry.emit();
  }

  getAddress(junkshop: Junkshop): string {
    return [
      junkshop.address,
      junkshop.barangay,
      junkshop.city,
    ]
      .filter((part): part is string => Boolean(part?.trim()))
      .filter((part, index, parts) =>
        parts.findIndex(
          existing => existing.toLowerCase() === part.toLowerCase(),
        ) === index,
      )
      .join(', ');
  }
}
