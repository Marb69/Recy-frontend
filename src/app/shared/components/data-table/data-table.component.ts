import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../pagination/pagination.component';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { ErrorAlertComponent } from '../error-alert/error-alert.component';

export type LoadingState = 'idle' | 'loading' | 'error' | 'success';

export interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, PaginationComponent, LoadingSpinnerComponent, ErrorAlertComponent],
  template: `
    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] overflow-hidden">
      <!-- Loading state -->
      <app-loading-spinner *ngIf="loadingState === 'loading'" [message]="loadingMessage"></app-loading-spinner>

      <!-- Error state -->
      <app-error-alert 
        *ngIf="loadingState === 'error'" 
        [message]="errorMessage" 
        [showRetry]="showRetry"
        (retry)="retry.emit()">
      </app-error-alert>

      <!-- Empty state -->
      <div *ngIf="loadingState !== 'loading' && loadingState !== 'error' && (!data || data.length === 0)" class="text-center py-16 px-6">
        <p class="text-[13px] font-semibold text-[#687776]">{{ emptyMessage }}</p>
        <p class="text-[12px] text-[#9ba8a8] mt-1">{{ emptySubMessage }}</p>
      </div>

      <!-- Scrollable table container -->
      <div *ngIf="loadingState !== 'loading' && loadingState !== 'error' && data && data.length > 0" 
           class="relative overflow-x-auto overflow-y-auto overscroll-x-contain"
           [style.max-height]="maxHeight">
        <!-- Table header (sticky while scrolling) -->
        <div class="sticky top-0 z-10 grid min-w-max gap-4 px-6 py-3.5 bg-[#f8fafb] border-b border-[#e8efef] 
                    shadow-[0_2px_4px_rgba(0,0,0,0.03)]"
             [ngClass]="headerVisibilityClass"
             [style.grid-template-columns]="gridColumns">
          <ng-container *ngIf="rowTemplate">
            <ng-container *ngFor="let col of columns">
          <div class="min-w-[120px] text-[11px] font-bold tracking-[.06em] text-[#485756]">
                {{ col.header }}
              </div>
            </ng-container>
          </ng-container>
        </div>

        <!-- Table body (scrolls with content) -->
        <ng-container *ngIf="rowTemplate">
          <ng-container *ngFor="let row of data; let i = index">
            <ng-container *ngTemplateOutlet="rowTemplate; context: { $implicit: row, index: i }"></ng-container>
          </ng-container>
        </ng-container>
      </div>

      <!-- Pagination controls (always visible below table) -->
      <app-pagination 
        *ngIf="showPagination"
        [currentPage]="currentPage"
        [totalPages]="totalPages"
        [total]="total"
        [pageSize]="pageSize"
        [pageSizes]="pageSizes"
        (pageChange)="pageChange.emit($event)"
        (pageSizeChange)="pageSizeChange.emit($event)">
      </app-pagination>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() loadingState: LoadingState = 'idle';
  @Input() loadingMessage = 'Loading...';
  @Input() errorMessage = 'An error occurred. Please try again.';
  @Input() emptyMessage = 'No data found';
  @Input() emptySubMessage = 'Try adjusting your search or filters';
  @Input() showRetry = true;
  @Input() showPagination = true;
  @Input() maxHeight = '400px';
  @Input() headerVisibilityClass = '';
  
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() total = 0;
  @Input() pageSize = 10;
  @Input() pageSizes = [10, 20, 50];

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() retry = new EventEmitter<void>();

  @ContentChild('rowTemplate', { static: true }) rowTemplate!: TemplateRef<any>;

  get gridColumns(): string {
    const colWidths = this.columns.map(col => {
      if (col.key === 'actions') return '100px';
      return 'minmax(120px, 1fr)';
    });
    return colWidths.join(' ');
  }
}
