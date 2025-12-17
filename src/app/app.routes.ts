import { Routes } from '@angular/router';
import { Tableau } from './tableau/tableau';
import { Details } from './details/details';

export const routes: Routes = [
  { path: '', component: Tableau },
  { path: 'details/:stormname=', component: Details },
  { path: '**', redirectTo: '' }
];
