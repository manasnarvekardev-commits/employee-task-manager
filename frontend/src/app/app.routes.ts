import { Routes } from '@angular/router';

import { EmployeeComponent } from './employee/employee.component';
import { TaskComponent } from './tasks/task.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full'
  },

  {
    path: 'employees',
    component: EmployeeComponent
  },

  {
    path: 'tasks',
    component: TaskComponent
  }

];
