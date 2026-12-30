import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Services } from './components/services/services';
import { AboutUs } from './components/about-us/about-us';
import { ContactUs } from './components/contact-us/contact-us';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'services', component: Services },
  { path: 'about-us', component: AboutUs },
  { path: 'contact-us', component: ContactUs }
];