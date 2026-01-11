import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Chart } from 'chart.js/auto';

interface Holding {
  coinName: string;
  currentPrice: number;
  amountOwned: number;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'section-b';

  @ViewChild('portfolioChart') chartRef!: ElementRef<HTMLCanvasElement>;
  chart!: Chart;

  holdings: Holding[] = [];

  coinName = '';
  currentPrice: number | null = null;
  amountOwned: number | null = null;

  ngAfterViewInit() {
    this.createChart();
  }

  addHolding() {
    if (!this.coinName || !this.currentPrice || !this.amountOwned) return;

    this.holdings.push({
      coinName: this.coinName,
      currentPrice: this.currentPrice,
      amountOwned: this.amountOwned,
    });

    this.coinName = '';
    this.currentPrice = null;
    this.amountOwned = null;

    this.updateChart();
  }

  deleteHolding(index: number) {
    this.holdings.splice(index, 1);
    this.updateChart();
  }

  getAssetValue(h: Holding): number {
    return h.currentPrice * h.amountOwned;
  }

  get grandTotal(): number {
    return this.holdings.reduce((sum, h) => sum + this.getAssetValue(h), 0);
  }

  createChart() {
    this.chart = new Chart(this.chartRef.nativeElement, {
      type: 'pie',
      data: {
        labels: [],
        datasets: [
          {
            data: [],
            backgroundColor: [
              '#3b82f6',
              '#22c55e',
              '#f97316',
              '#a855f7',
              '#ef4444',
              '#14b8a6',
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#e5e7eb' },
          },
        },
      },
    });
  }

  updateChart() {
    if (!this.chart) return;

    this.chart.data.labels = this.holdings.map((h) => h.coinName);
    this.chart.data.datasets[0].data = this.holdings.map((h) =>
      this.getAssetValue(h)
    );

    this.chart.update();
  }
}
