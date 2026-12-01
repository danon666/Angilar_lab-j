import { Routes } from '@angular/router';
import {List} from './list/list';
import {Details} from './details/details';
import {AddPerson} from './add-person/add-person';
import {NotFound} from './not-found/not-found';
import {Tasks} from './tasks/tasks';
import {Archive} from './archive/archive';

export const routes: Routes = [
  {path: "list", component: List},
  {path: "details/:id", component: Details},
  {path: "add", component: AddPerson},
  {path: "", redirectTo: "/list",pathMatch: "full"},
  {path: "tasks", component: Tasks},
  {path: "archive", component: Archive},
  {path: '',redirectTo: '/tasks',pathMatch: 'full'},
  {path: "**", component: NotFound},

];
