import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { ItemsService } from '../../../../core/services/item.service';
import { Item } from '../../../../core/models/ItemModel';
import { ConfirmationPopupComponent } from '../../../../layouts/confirmation-popup/confirmation-popup';

@Component({
  selector: 'app-items-list-page',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatSelectModule
  ],
  templateUrl: './items-list-page.html',
  styleUrl: './items-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemsListPageComponent implements AfterViewInit {
  private itemsService = inject(ItemsService);
  private dialog = inject(MatDialog);
  private cdr = inject(ChangeDetectorRef);

  readonly displayedColumns: string[] = [
    'name',
    'brand',
    'gender',
    'class',
    'qtyOnHand',
    'qtyOnWater',
    'qtyOnOrder',
    'status',
    'createdAt',
    'actions'
  ];

  readonly dataSource = new MatTableDataSource<Item>([]);

  readonly genderOptions: string[] = [];
  readonly classOptions: string[] = [];

  searchTerm = '';
  selectedGender = 'All';
  selectedClass = 'All';

  loading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this.dataSource.filterPredicate = (data: Item, filter: string): boolean => {
      const parsedFilter = JSON.parse(filter) as {
        searchTerm: string;
        gender: string;
        class: string;
      };

      const matchesSearch = [
        data.name,
        data.description,
        data.brand,
        data.gender,
        data.class,
        data.status,
        String(data.qtyOnHand),
        String(data.qtyOnWater),
        String(data.qtyOnOrder)
      ]
        .join(' ')
        .toLowerCase()
        .includes(parsedFilter.searchTerm);

      const matchesGender =
        parsedFilter.gender === 'All' || data.gender === parsedFilter.gender;

      const matchesClass =
        parsedFilter.class === 'All' || data.class === parsedFilter.class;

      return matchesSearch && matchesGender && matchesClass;
    };

    this.loadItems();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applySearchFilter(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.updateFilter();
  }

  applyDropdownFilters(): void {
    this.updateFilter();
  }

  clearAllFilters(): void {
    this.searchTerm = '';
    this.selectedGender = 'All';
    this.selectedClass = 'All';
    this.updateFilter();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.updateFilter();
  }

  deleteItem(item: Item): void {
    const dialogRef = this.dialog.open(ConfirmationPopupComponent, {
      width: '440px',
      autoFocus: false,
      data: {
        title: 'Delete item',
        message: `Are you sure you want to delete "${item.name}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed) {
        return;
      }

      this.itemsService.deleteItem(item.id);
      this.loadItems(500); 
    });
  }

  private loadItems(delayMs = 800): void {
  this.loading = true;
  this.cdr.markForCheck();

  setTimeout(() => {
    const items = this.itemsService.getItems();

    this.dataSource.data = items;
    this.updateAvailableFilters(items);
    this.updateFilter();

    this.loading = false;
    this.cdr.detectChanges();

    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
      this.paginator.firstPage();
    }

    if (this.sort) {
      this.dataSource.sort = this.sort;
    }

    this.cdr.markForCheck();
  }, delayMs);
}

  private updateFilter(): void {
    this.dataSource.filter = JSON.stringify({
      searchTerm: this.searchTerm,
      gender: this.selectedGender,
      class: this.selectedClass
    });

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  private getUniqueValues(items: Item[], key: keyof Pick<Item, 'gender' | 'class'>): string[] {
    return [...new Set(items.map(item => item[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }

  private updateAvailableFilters(items: Item[]): void {
    const genders = this.getUniqueValues(items, 'gender');
    const classes = this.getUniqueValues(items, 'class');

    this.genderOptions.length = 0;
    this.genderOptions.push(...genders);

    this.classOptions.length = 0;
    this.classOptions.push(...classes);

    if (this.selectedGender !== 'All' && !this.genderOptions.includes(this.selectedGender)) {
      this.selectedGender = 'All';
    }

    if (this.selectedClass !== 'All' && !this.classOptions.includes(this.selectedClass)) {
      this.selectedClass = 'All';
    }
  }
}