import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-3 sm:gap-4 px-3 sm:px-6 py-4 border-t border-[#e8efef] bg-white">
      <!-- Entries info -->
      <div class="text-[13px] text-[#687776]">
        Showing {{ getShowingFrom() }}–{{ getShowingTo() }} of {{ total }} entries
      </div>

      <!-- Page size selector -->
      <div class="flex items-center gap-2">
        <label class="text-[13px] text-[#687776]" for="table-page-size">Rows per page:</label>
        <select 
          id="table-page-size"
          [value]="pageSize"
          (change)="onPageSizeChange($event)"
          class="cursor-pointer px-2 py-1.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">
          <option *ngFor="let size of pageSizes" [value]="size">{{ size }}</option>
        </select>
      </div>

      <!-- Pagination controls -->
      <div class="flex flex-wrap items-center justify-center gap-1" role="navigation" aria-label="Table pagination">
        <!-- Previous button -->
        <button 
          (click)="previousPage()"
          [disabled]="currentPage === 1"
          [class.opacity-50]="currentPage === 1"
          [class.cursor-not-allowed]="currentPage === 1"
          aria-label="Previous page"
          class="cursor-pointer px-3 py-1.5 rounded-lg border border-[#dde6ed] text-[13px] text-[#172a2a] hover:bg-[#f4f7f9] transition-colors disabled:hover:bg-white">
          Previous
        </button>

        <!-- Page numbers -->
        <div class="flex items-center gap-1">
          <ng-container *ngFor="let page of getVisiblePages(); let i = index">
            <!-- Ellipsis before -->
            <span *ngIf="i === 0 && page > 1" class="px-2 text-[#687776]">...</span>
            
            <button 
              (click)="goToPage(page)"
              [class.bg-[#075340]]="page === currentPage"
              [class.text-white]="page === currentPage"
              [class.bg-white]="page !== currentPage"
              [class.text-[#172a2a]]="page !== currentPage"
              [class.border]="page !== currentPage"
              [class.border-[#dde6ed]]="page !== currentPage"
              [attr.aria-current]="page === currentPage ? 'page' : null"
              [attr.aria-label]="'Page ' + page"
              class="cursor-pointer min-w-[36px] px-3 py-1.5 rounded-lg text-[13px] font-medium hover:bg-[#f4f7f9] transition-colors">
              {{ page }}
            </button>
            
            <!-- Ellipsis after -->
            <span *ngIf="i === getVisiblePages().length - 1 && page < totalPages" class="px-2 text-[#687776]">...</span>
          </ng-container>
        </div>

        <!-- Next button -->
        <button 
          (click)="nextPage()"
          [disabled]="currentPage === totalPages || totalPages === 0"
          [class.opacity-50]="currentPage === totalPages || totalPages === 0"
          [class.cursor-not-allowed]="currentPage === totalPages || totalPages === 0"
          aria-label="Next page"
          class="cursor-pointer px-3 py-1.5 rounded-lg border border-[#dde6ed] text-[13px] text-[#172a2a] hover:bg-[#f4f7f9] transition-colors disabled:hover:bg-white">
          Next
        </button>
      </div>
    </div>
  `,
})
export class PaginationComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() total = 0;
  @Input() pageSize = 10;
  @Input() pageSizes = [10, 20, 50];

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();

  getShowingFrom(): number {
    if (this.total === 0) return 0;
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  getShowingTo(): number {
    const to = this.currentPage * this.pageSize;
    return to > this.total ? this.total : to;
  }

  getVisiblePages(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    
    if (this.totalPages <= maxVisible) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      let start = Math.max(2, this.currentPage - 1);
      let end = Math.min(this.totalPages - 1, this.currentPage + 1);
      
      if (this.currentPage <= 3) {
        end = Math.min(this.totalPages - 1, 4);
      }
      
      if (this.currentPage >= this.totalPages - 2) {
        start = Math.max(2, this.totalPages - 3);
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (this.totalPages > 1) {
        pages.push(this.totalPages);
      }
    }
    
    return pages;
  }

  onPageSizeChange(event: Event): void {
    const newSize = parseInt((event.target as HTMLSelectElement).value, 10);
    const cappedSize = Math.min(newSize, 50);
    this.pageSizeChange.emit(cappedSize);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.pageChange.emit(this.currentPage - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.pageChange.emit(this.currentPage + 1);
    }
  }

  goToPage(page: number): void {
    if (page !== this.currentPage && page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }
}
