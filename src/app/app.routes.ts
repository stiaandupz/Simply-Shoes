import { Routes } from '@angular/router';
import { ItemsListPageComponent } from './features/items/pages/items-list-page/items-list-page';
import { ItemDetailPageComponent } from './features/items/pages/item-detail-page/item-detail-page';
import { ItemEditPageComponent } from './features/items/pages/item-edit-page/item-edit-page';
import { ItemCreatePageComponent } from './features/items/pages/item-create-page/item-create-page';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'items' },
    { path: 'items', component: ItemsListPageComponent },
    { path: 'items/new', component: ItemCreatePageComponent },
    { path: 'items/:id', component: ItemDetailPageComponent },
    { path: 'items/:id/edit', component: ItemEditPageComponent },
    { path: '**', redirectTo: 'items' }
];
