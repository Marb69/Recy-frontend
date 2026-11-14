import { Component, Input } from '@angular/core';
import { IdentificationReportSummary } from '../../models/identification-report.model';

@Component({
  selector: 'app-report-summary-cards',
  standalone: true,
  templateUrl: './report-summary-cards.html',
})
export class ReportSummaryCards {
  @Input() summary: IdentificationReportSummary | null = null;
  @Input() loading = false;

  value(key: keyof IdentificationReportSummary): string {
    if (!this.summary) {
      return '--';
    }
    return String(this.summary[key]);
  }
}
