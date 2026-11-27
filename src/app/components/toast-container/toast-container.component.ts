import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { ToastService, ToastVariant } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-container.component.html',
  styleUrl: './toast-container.component.css',
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);

  protected variantClass(v: ToastVariant): string {
    switch (v) {
      case 'success':
        return 'border-l-4 border-emerald-400';
      case 'error':
        return 'border-l-4 border-red-400';
      default:
        return 'border-l-4 border-primary-300';
    }
  }
}
