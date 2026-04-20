import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Item } from '../models/ItemModel';
import { DEMO_ITEMS } from '../demo-data/items.demo.data';

const STORAGE_KEY = 'items';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private ensureSeedData(): void {
    if (!this.isBrowser) {
      return;
    }

    const existing = localStorage.getItem(STORAGE_KEY);

    if (!existing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_ITEMS));
    }
  }

  getItems(): Item[] {
    if (!this.isBrowser) {
      return [];
    }

    this.ensureSeedData();

    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Item[];
    } catch (error) {
      console.error('Failed to parse items from localStorage', error);
      return [];
    }
  }

  saveItems(items: Item[]): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  getItemById(id: string): Item | undefined {
    return this.getItems().find(item => item.id === id);
  }

  addItem(item: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>): Item {
    const now = new Date().toISOString();

    const newItem: Item = {
      id: this.generateId(),
      name: item.name,
      description: item.description,
      brand: item.brand,
      gender: item.gender,
      class: item.class,
      qtyOnHand: item.qtyOnHand,
      qtyOnWater: item.qtyOnWater,
      qtyOnOrder: item.qtyOnOrder,
      status: item.status,
      createdAt: now,
      updatedAt: now
    };

    const items = this.getItems();
    items.push(newItem);
    this.saveItems(items);

    return newItem;
  }

  updateItem(
    id: string,
    updates: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>
  ): Item | null {
    const items = this.getItems();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
      return null;
    }

    const existingItem = items[index];

    const updatedItem: Item = {
      ...existingItem,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    items[index] = updatedItem;
    this.saveItems(items);

    return updatedItem;
  }

  deleteItem(id: string): void {
    const items = this.getItems().filter(item => item.id !== id);
    this.saveItems(items);
  }

  resetToDemoData(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_ITEMS));
  }

  clearItems(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.removeItem(STORAGE_KEY);
  }

  private generateId(): string {
    if (this.isBrowser && 'crypto' in globalThis && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }

    return Math.random().toString(36).slice(2);
  }
}