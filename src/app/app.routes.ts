import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { AboutPage } from './about/about.page';

export const routes: Routes = [
  {
    path: 'home',
    component: HomePage,
  },
  {
    path: 'about',
    component: AboutPage,
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
