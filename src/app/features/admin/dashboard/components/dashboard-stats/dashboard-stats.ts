import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-stats',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-stats.html',
  styleUrl: './dashboard-stats.css',
})
export class DashboardStats {
  @Input() activeMaterials = 0;
  @Input() activeJunkshops = 0;
  @Input() verifiedJunkshops = 0;
  @Input() priceRecords: number | null = null;

  @Input() materialsLoading = false;
  @Input() junkshopsLoading = false;
  @Input() verifiedLoading = false;
  @Input() pricesLoading = false;
  @Input() materialsError = '';
  @Input() junkshopsError = '';
  @Input() pricesError = '';
}
