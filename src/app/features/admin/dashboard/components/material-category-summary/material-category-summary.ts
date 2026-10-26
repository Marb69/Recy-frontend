import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Material } from '../../models/material.model';

interface CategorySummary {
  name: string;
  count: number;
}

@Component({
  selector: 'app-material-category-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './material-category-summary.html',
})
export class MaterialCategorySummary {
  @Input() materials: Material[] = [];
  @Input() loading = false;
  @Input() error = '';

  @Output() retry = new EventEmitter<void>();

  get categorySummary(): CategorySummary[] {
    const counts = new Map<string, number>();

    for (const material of this.materials) {
      if (!material.is_active) {
        continue;
      }

      const category = material.category?.trim() || 'Uncategorized';
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }

    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  get activeCount(): number {
    return this.materials.filter((material) => material.is_active).length;
  }

  get maxCategoryCount(): number {
    return Math.max(1, ...this.categorySummary.map((category) => category.count));
  }

  onRetry(): void {
    this.retry.emit();
  }
}
