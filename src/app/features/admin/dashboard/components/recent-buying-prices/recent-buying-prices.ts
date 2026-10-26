
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { MaterialPrice } from '../../models/material-price.model';

@Component({
  selector: 'app-recent-buying-prices',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-buying-prices.html',
})
export class RecentBuyingPrices {
  @Input() prices: MaterialPrice[] = [];
  @Input() total: number | null = null;
  @Input() loading = false;
  @Input() error = '';

  @Output() retry = new EventEmitter<void>();

  onRetry(): void {
    this.retry.emit();
  }

  formatPrice(price: MaterialPrice): string {
    const currency = price.currency || 'PHP';

    let formatter: Intl.NumberFormat;

    try {
      formatter = new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency,
        maximumFractionDigits: 2,
      });
    } catch {
      formatter = new Intl.NumberFormat('en-PH', {
        maximumFractionDigits: 2,
      });
    }

    if (price.min_price == null && price.max_price == null) {
      return 'Price unavailable';
    }

    if (price.min_price == null) {
      return `${formatter.format(price.max_price!)} / ${price.unit}`;
    }

    if (price.max_price == null || price.min_price === price.max_price) {
      return `${formatter.format(price.min_price)} / ${price.unit}`;
    }

    return `${formatter.format(price.min_price)} – ${formatter.format(price.max_price)} / ${price.unit}`;
  }
}
