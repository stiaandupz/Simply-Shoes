import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface ConfirmationPopupData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-confirmation-popup',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './confirmation-popup.html',
  styleUrl: './confirmation-popup.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmationPopupComponent {
  readonly dialogRef = inject(MatDialogRef<ConfirmationPopupComponent, boolean>);
  readonly data = inject<ConfirmationPopupData>(MAT_DIALOG_DATA);

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}