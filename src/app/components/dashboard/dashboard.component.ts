import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartData, ChartOptions } from 'chart.js';
import DataLabelsPlugin from 'chartjs-plugin-datalabels';

import { PublisherRecord, SupabaseService } from '../../services/supabase.service';
import { ToastService } from '../../services/toast.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  protected recordsLoading = false;
  protected yearRecords: PublisherRecord[] = [];

  protected readonly theme = inject(ThemeService);

  constructor(
    protected readonly supabase: SupabaseService,
    private readonly router: Router,
    private readonly toast: ToastService,
    private readonly cdr: ChangeDetectorRef
  ) {
    Chart.register(DataLabelsPlugin);
    effect(() => {
      this.supabase.serviceYear();
      void this.loadRecordsForYear();
    });
    effect(() => {
      this.theme.isDark();
      this.donutChartData = this.buildDonutChartData();
      this.cdr.detectChanges();
    });
  }

  protected get totalPublishers(): number {
    return this.yearRecords.filter((r) => !r.inactive).length;
  }

  protected get regularPioneerCount(): number {
    return this.yearRecords.filter((r) => r.regular_pioneer).length;
  }

  protected get auxiliaryPioneerCount(): number {
    return this.yearRecords.filter((r) =>
      r.months?.some((m) => m.auxiliaryPioneer)
    ).length;
  }

  protected get elderCount(): number {
    return this.yearRecords.filter((r) => r.elder).length;
  }

  protected get ministerialServantCount(): number {
    return this.yearRecords.filter((r) => r.ministerial_servant).length;
  }

  protected get unbaptizedPublisherCount(): number {
    return this.yearRecords.filter((r) => r.unbaptized_publisher).length;
  }

  protected get inactivePublisherCount(): number {
    return this.yearRecords.filter((r) => !!r.inactive).length;
  }

  protected searchQuery = '';

  protected donutChartData: ChartData<'doughnut'> = this.buildDonutChartData();

  protected readonly centerTextPlugin = {
    id: 'centerText',
    afterDatasetsDraw: (chart: Chart) => {
      const isDark = document.documentElement.classList.contains('dark');
      const { ctx, chartArea: { left, top, right, bottom } } = chart;
      const cx = (left + right) / 2;
      const cy = (top + bottom) / 2;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '500 34px Roboto, sans-serif';
      ctx.fillStyle = isDark ? '#e4e3ee' : '#1b1b27';
      ctx.fillText(String(this.totalPublishers), cx, cy - 6);
      ctx.font = '500 12px Roboto, sans-serif';
      ctx.fillStyle = isDark ? '#c7c6d6' : '#46465a';
      ctx.fillText('Active', cx, cy + 20);
      ctx.restore();
    },
  };

  protected readonly connectorLinesPlugin = {
    id: 'doughnutConnectors',
    afterDatasetsDraw: (chart: Chart) => {
      const { ctx } = chart;
      chart.data.datasets.forEach((_: unknown, i: number) => {
        const meta = chart.getDatasetMeta(i);
        (meta.data as any[]).forEach((arc, j) => {
          const value = chart.data.datasets[i].data[j] as number;
          if (!value) return;
          const { startAngle, endAngle, outerRadius, x, y } = arc;
          const midAngle = (startAngle + endAngle) / 2;
          const cos = Math.cos(midAngle);
          const sin = Math.sin(midAngle);
          const x1 = x + cos * outerRadius;
          const y1 = y + sin * outerRadius;
          const x2 = x + cos * (outerRadius + 16);
          const y2 = y + sin * (outerRadius + 16);
          const bgColors = (chart.data.datasets[i] as any).backgroundColor;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = bgColors[j];
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        });
      });
    },
  };

  protected readonly chartPlugins = [this.connectorLinesPlugin, this.centerTextPlugin];

  protected readonly donutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    layout: { padding: { top: 48, bottom: 48, left: 72, right: 72 } },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        callbacks: {
          title: (items) => items[0]?.label ?? '',
          label: (ctx) => {
            const descriptions: Record<string, string> = {
              'Elders': ' Appointed overseers of the congregation',
              'Ministerial Servants': ' Appointed ministerial servants',
              'Regular Pioneers': ' Publishers with regular pioneer status',
              'Auxiliary Pioneers': ' Publishers who auxiliary pioneered this year',
              'Unbaptized Publishers': ' Publishers not yet baptized',
              'Other Active': ' Active publishers with no specific privilege',
            };
            const label = ctx.label ?? '';
            const desc = descriptions[label] ?? '';
            return ` ${ctx.parsed} publishers —${desc}`;
          },
        },
        padding: 12,
        boxPadding: 6,
        titleFont: { size: 13, weight: 'bold', family: 'Roboto' },
        bodyFont: { size: 12, family: 'Roboto' },
        backgroundColor: '#30303c',
        titleColor: '#f2f0fa',
        bodyColor: '#c9c9d8',
        cornerRadius: 8,
      },
      datalabels: {
        display: (ctx) => (ctx.dataset.data[ctx.dataIndex] as number) > 0,
        anchor: 'end',
        align: 'end',
        offset: 20,
        formatter: (value, ctx) => {
          const label = ctx.chart.data.labels?.[ctx.dataIndex] ?? '';
          return `${label}: ${value}`;
        },
        color: () => document.documentElement.classList.contains('dark') ? '#c7c6d6' : '#46465a',
        font: { size: 11, family: 'Roboto', weight: 'bold' },
        textAlign: 'center',
      },
    } as ChartOptions<'doughnut'>['plugins'],
  };

  protected async onEldersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'elder' },
    });
  }

  protected async onRegularPioneersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'regular-pioneer' },
    });
  }

  protected async onTotalPublishersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'all' },
    });
  }

  protected async onAuxiliaryPioneersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'auxiliary-pioneer' },
    });
  }

  protected async onMinisterialServantsCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'ministerial-servant' },
    });
  }

  protected async onUnbaptizedPublishersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'unbaptized-publisher' },
    });
  }

  protected async onInactivePublishersCardClick(): Promise<void> {
    await this.router.navigate(['/publishers-record/search-records'], {
      queryParams: { privilege: 'inactive' },
    });
  }

  protected async onDashboardSearch(): Promise<void> {
    const text = this.searchQuery.trim();
    if (!text) return;
    await this.router.navigate(['/publishers-record/search-records'], { queryParams: { q: text } });
  }

  protected onClearSearch(): void {
    this.searchQuery = '';
  }

  private async loadRecordsForYear(): Promise<void> {
    this.recordsLoading = true;
    this.cdr.detectChanges();

    try {
      this.yearRecords = await this.supabase.getPublisherRecordsByServiceYear(
        this.supabase.serviceYear()
      );
      this.donutChartData = this.buildDonutChartData();
    } catch (err) {
      this.toast.showError(
        err instanceof Error ? err.message : 'Failed to load service year records.'
      );
    } finally {
      this.recordsLoading = false;
      this.cdr.detectChanges();
    }
  }

  private buildDonutChartData(): ChartData<'doughnut'> {
    const elders = this.elderCount;
    const ms = this.ministerialServantCount;
    const rp = this.regularPioneerCount;
    const ap = this.auxiliaryPioneerCount;
    const ubp = this.unbaptizedPublisherCount;
    const other = Math.max(0, this.totalPublishers - elders - ms - rp - ap - ubp);
    return {
      labels: ['Elders', 'Ministerial Servants', 'Regular Pioneers', 'Auxiliary Pioneers', 'Unbaptized Publishers', 'Other Active'],
      datasets: [{
        data: [elders, ms, rp, ap, ubp, other],
        backgroundColor: document.documentElement.classList.contains('dark')
          ? ['#c5c3ff', '#a6a5fb', '#8587f3', '#6467e8', '#4f46e5', '#6f6f85']
          : ['#4f46e5', '#6467e8', '#8587f3', '#a6a5fb', '#c5c3ff', '#c9c9d8'],
        borderWidth: 2,
        borderColor: document.documentElement.classList.contains('dark') ? '#0d0d13' : '#fff',
        hoverOffset: 6,
      }],
    };
  }
}
