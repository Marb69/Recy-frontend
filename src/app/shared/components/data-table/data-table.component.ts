import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../pagination/pagination.component';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { ErrorAlertComponent } from '../error-alert/error-alert.component';

export type LoadingState = 'idle' | 'loading' | 'error' | 'success';

export interface TableColumn {
  key: string;
  header: string;
  /** Header and cell alignment; must match the alignment classes on the page's <td> cells. */
  align?: 'left' | 'center' | 'right';
  /** Optional column width for the <colgroup>, e.g. '30%' or '120px'. */
  width?: string;
}

/**
 * Shared RecycLens data table.
 *
 * Pages supply two content templates:
 *  - #rowTemplate: one <tr class="rt-row"> with <td class="rt-td"> cells (desktop, shown >= 1000px)
 *  - #mobileCardTemplate (optional): one card <div> per row (shown below 1000px)
 *
 * Typography, padding, borders, hover, and action buttons come from the shared
 * .rt-* styles in styles.css so every table follows the same design standard.
 */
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
        <p class="text-[14px] font-semibold text-[#687776]">{{ emptyMessage }}</p>
        <p class="text-[13px] text-[#9ba8a8] mt-1">{{ emptySubMessage }}</p>
      </div>

      <!-- Desktop table (switches to the card list below 1000px) -->
      <div *ngIf="loadingState !== 'loading' && loadingState !== 'error' && data && data.length > 0" 
           class="relative overflow-x-auto overflow-y-auto overscroll-x-contain max-[1000px]:hidden"
           [style.max-height]="maxHeight">
        <table class="w-full min-w-[1000px] table-fixed border-separate border-spacing-0">
          <colgroup>
            <col *ngFor="let col of columns" [style.width]="col.width || null" />
          </colgroup>
          <thead>
            <tr>
              <th *ngFor="let col of columns" 
                  scope="col" 
                  class="rt-th"
                  [class.text-center]="col.align === 'center'"
                  [class.text-right]="col.align === 'right'">
                {{ col.header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <ng-container *ngIf="rowTemplate">
              <ng-container *ngFor="let row of data">
                <ng-container *ngTemplateOutlet="rowTemplate; context: { $implicit: row }"></ng-container>
              </ng-container>
            </ng-container>
          </tbody>
        </table>
      </div>

      <!-- Mobile card list (shown below 1000px) -->
      <div *ngIf="mobileCardTemplate && loadingState !== 'loading' && loadingState !== 'error' && data && data.length > 0"
           class="hidden max-[1000px]:block">
        <ng-container *ngFor="let row of data">
          <ng-container *ngTemplateOutlet="mobileCardTemplate; context: { $implicit: row }"></ng-container>
        </ng-container>
      </div>

      <!-- Pagination controls (always visible below the table) -->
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
  @Input() maxHeight = '480px';

  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() total = 0;
  @Input() pageSize = 10;
  @Input() pageSizes = [10, 20, 50];

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() retry = new EventEmitter<void>();

  @ContentChild('rowTemplate', { static: true }) rowTemplate!: TemplateRef<any>;
  @ContentChild('mobileCardTemplate', { static: true }) mobileCardTemplate?: TemplateRef<any>;
}
