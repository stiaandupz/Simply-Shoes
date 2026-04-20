import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { StepperOrientation } from '@angular/cdk/stepper';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ItemsService } from '../../../../core/services/item.service';

@Component({
  selector: 'app-item-create-page',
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
  templateUrl: './item-create-page.html',
  styleUrl: './item-create-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemCreatePageComponent {
  private fb = inject(FormBuilder);
  private itemsService = inject(ItemsService);
  private router = inject(Router);

  readonly isSaving = signal(false);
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

    this.isSaving.set(true);

    await new Promise(resolve => setTimeout(resolve, 1200));

    this.itemsService.addItem({
      ...this.itemDetailsGroup.getRawValue(),
      ...this.inventoryGroup.getRawValue(),
      ...this.statusGroup.getRawValue()
    });

    this.itemDetailsGroup.reset({
      name: '',
      description: '',
      brand: '',
      gender: '',
      class: ''
    });

    this.inventoryGroup.reset({
      qtyOnHand: 0,
      qtyOnWater: 0,
      qtyOnOrder: 0
    });

    this.statusGroup.reset({
      status: ''
    });

    this.isSaving.set(false);
    await this.router.navigate(['/items']);
  }


  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}