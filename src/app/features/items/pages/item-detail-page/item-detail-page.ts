import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Item } from '../../../../core/models/ItemModel';
import { ItemsService } from '../../../../core/services/item.service';

@Component({
  selector: 'app-item-detail-page',
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './item-detail-page.html',
  styleUrl: './item-detail-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemDetailPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private itemsService = inject(ItemsService);

  readonly item = signal<Item | null>(null);

  readonly statusClass = computed(() => {
    const status = this.item()?.status;

    if (status === 'Active') {
      return 'status-chip status-chip--active';
    }

    return 'status-chip status-chip--inactive';
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/items']);
      return;
    }

    const foundItem = this.itemsService.getItemById(id);

    if (!foundItem) {
      this.router.navigate(['/items']);
      return;
    }

    this.item.set(foundItem);
  }
}