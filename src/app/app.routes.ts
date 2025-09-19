import { Routes } from '@angular/router';
import { HomePageComponent } from "./shared/home-page/home-page.component";
import { CounterpageComponent } from './pages/counterpage/counterpage.component';

export const routes: Routes = [
    { path: '', component: HomePageComponent },
    {path: 'counter', component: CounterpageComponent},
    { path: '**', redirectTo: '' }
];
