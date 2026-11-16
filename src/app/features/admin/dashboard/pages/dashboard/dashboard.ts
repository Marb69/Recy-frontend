import { CommonModule } from '@angular/common';
import { DestroyRef } from '@angular/core';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DashboardStats } from '../../components/dashboard-stats/dashboard-stats';
import { RecentBuyingPrices } from '../../components/recent-buying-prices/recent-buying-prices';
import { MaterialCategorySummary } from '../../components/material-category-summary/material-category-summary';
import { JunkshopNetworkSummary } from '../../components/junkshop-network-summary/junkshop-network-summary';
import { MaterialService } from '../../services/material.service';
import { Material } from '../../models/material.model';
import { JunkshopService } from '../../services/junkshop.service';
import { MaterialPriceService } from '../../services/material-price.service';
import { MaterialPrice } from '../../models/material-price.model';
import { Junkshop } from '../../models/junkshop.model';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    DashboardStats,
    RecentBuyingPrices,
    MaterialCategorySummary,
    JunkshopNetworkSummary,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly materialService = inject(MaterialService);
  private readonly junkshopService = inject(JunkshopService);
  private readonly priceService = inject(MaterialPriceService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly destroyRef = inject(DestroyRef);

  // Dashboard data
  materials: Material[] = [];
  junkshops: Junkshop[] = [];
  recentPrices: MaterialPrice[] = [];

  // Dashboard counts
  totalJunkshops = 0;
  activeJunkshops = 0;
  totalPriceRecords: number | null = null;

  // Loading states
  materialsLoading = true;
  junkshopsLoading = true;
  pricesLoading = true;

  // Error states
  materialsError = '';
  junkshopsError = '';
  pricesError = '';

  ngOnInit(): void {
    this.realtime.adminChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'materials') {
        this.loadMaterials();
      } else if (change.resource === 'junkshops') {
        this.loadJunkshops();
      } else if (change.resource === 'prices') {
        this.loadRecentPrices();
      }
    });
    this.loadMaterials();
    this.loadJunkshops();
    this.loadRecentPrices();
  }

  get activeMaterialsCount(): number {
    return this.materials.filter((material) => material.is_active).length;
  }

  get inactiveJunkshops(): number {
    return Math.max(this.totalJunkshops - this.activeJunkshops, 0);
  }

  loadMaterials(): void {
    this.materialsLoading = true;
    this.materialsError = '';

    this.materialService.getAll().subscribe({
      next: (data) => {
        this.materials = data;
        this.materialsLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Materials request failed:', error);

        this.materialsError = 'Unable to load materials. Please try again.';

        this.materialsLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  loadJunkshops(): void {
    this.junkshopsLoading = true;
    this.junkshopsError = '';

    this.junkshopService.getDashboardData().subscribe({
      next: (response) => {
        this.junkshops = response.data ?? [];

        if (response.summary) {
          this.totalJunkshops = response.summary.total;
          this.activeJunkshops = response.summary.active;
        }

        this.junkshopsLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Junkshops request failed:', error);

        this.junkshopsError = 'Unable to load junkshops. Please try again.';

        this.junkshopsLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  loadRecentPrices(): void {
    this.pricesLoading = true;
    this.pricesError = '';

    this.priceService.getRecent().subscribe({
      next: (response) => {
        this.recentPrices = response.data ?? [];
        this.totalPriceRecords = response.meta?.total ?? null;

        this.pricesLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        console.error('Buying prices request failed:', error);

        this.pricesError = 'Unable to load buying prices. Please try again.';

        this.pricesLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
