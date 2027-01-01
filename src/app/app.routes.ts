import { Routes } from '@angular/router';
import { ListEmployees } from './list-employees/list-employees';
import { AddEditEmployees } from './add-edit-employees/add-edit-employees';

export const routes: Routes = [
    { path: '', redirectTo: '/add', pathMatch: 'full' },
    { path: 'add', component: AddEditEmployees },
    { path: 'edit/:id', component: AddEditEmployees },
    { path: 'list', component: ListEmployees }
];
