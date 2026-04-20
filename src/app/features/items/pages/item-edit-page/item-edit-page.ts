import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal
} from '@angular/core';
import { StepperOrientation } from '@angular/cdk/stepper';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ItemsService } from '../../../../core/services/item.service';
import { Item } from '../../../../core/models/ItemModel';

@Component({
  selector: 'app-item-edit-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatStepperModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './item-edit-page.html',
  styleUrl: './item-edit-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemEditPageComponent {
  private fb = inject(FormBuilder);
  private itemsService = inject(ItemsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  readonly isSaving = signal(false);
  readonly item = signal<Item | null>(null);
  readonly statusOptions = ['Active', 'Inactive'] as const;
  readonly stepperOrientation = signal<StepperOrientation>(
    window.innerWidth <= 768 ? 'vertical' : 'horizontal'
  );

  readonly itemDetailsGroup = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    brand: ['', [Validators.required, Validators.maxLength(100)]],
    gender: ['', [Validators.required, Validators.maxLength(500)]],
    class: ['', [Validators.required, Validators.maxLength(100)]],
  });

  readonly inventoryGroup = this.fb.nonNullable.group({
    qtyOnHand: [0, [Validators.required, Validators.min(0)]],
    qtyOnWater: [0, [Validators.required, Validators.min(0)]],
    qtyOnOrder: [0, [Validators.required, Validators.min(0)]],
  });

  readonly statusGroup = this.fb.nonNullable.group({
    status: ['', [Validators.required]],
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/items']);
      return;
    }

    const existingItem = this.itemsService.getItemById(id);

    if (!existingItem) {
      this.router.navigate(['/items']);
      return;
    }

    this.item.set(existingItem);

    this.itemDetailsGroup.patchValue({
      name: existingItem.name,
      description: existingItem.description,
      brand: existingItem.brand,
      gender: existingItem.gender,
      class: existingItem.class
    });

    this.inventoryGroup.patchValue({
      qtyOnHand: existingItem.qtyOnHand,
      qtyOnWater: existingItem.qtyOnWater,
      qtyOnOrder: existingItem.qtyOnOrder
    });

    this.statusGroup.patchValue({
      status: existingItem.status
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.stepperOrientation.set(
      window.innerWidth <= 768 ? 'vertical' : 'horizontal'
    );
  }

  async onSubmit(): Promise<void> {
    if (
      this.itemDetailsGroup.invalid ||
      this.inventoryGroup.invalid ||
      this.statusGroup.invalid
    ) {
      this.itemDetailsGroup.markAllAsTouched();
      this.inventoryGroup.markAllAsTouched();
      this.statusGroup.markAllAsTouched();
      return;
    }

    if (this.isSaving()) {
      return;
    }

    const currentItem = this.item();

    if (!currentItem) {
      return;
    }

    this.isSaving.set(true);

    await new Promise(resolve => setTimeout(resolve, 1200));

    this.itemsService.updateItem(currentItem.id, {
      ...this.itemDetailsGroup.getRawValue(),
      ...this.inventoryGroup.getRawValue(),
      ...this.statusGroup.getRawValue()
    });

    this.isSaving.set(false);
    await this.router.navigate(['/items']);
  }
}