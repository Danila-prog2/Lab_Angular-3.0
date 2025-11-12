import { Routes } from '@angular/router';

import { HomeComponent } from './home/home';
import { Info } from './info/info';
import { RegisterComponent } from './registration/registration';
import { PageNotFound } from './page-not-found/page-not-found';
import { UserAccountComponent } from './user-account/user-account';
import { CourseList } from './course-list/course-list';
import { Course } from './courses/course';

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'registration', component: RegisterComponent },
  { path: 'courses', component: CourseList },
  { path: 'courses/:id', component: Course }, // курс сам проверяет наличие ID
  { path: 'info', component: Info },
  { path: 'account', component: UserAccountComponent },

  // отдельный путь для 404
  { path: 'not-found', component: PageNotFound },

  // универсальный обработчик неизвестных маршрутов
  { path: '**', redirectTo: '/not-found' }
];
