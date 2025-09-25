import { Routes } from '@angular/router';
import { HomePageComponent } from './shared/home-page/home-page.component';
import { CounterpageComponent } from './pages/counterpage/counterpage.component';
import { StructuralDirectivesPageComponent } from './pages/structural-directives-page/structural-directives-page.component';
import { AttributeDirectivesPageComponent } from './pages/attribute-directives-page/attribute-directives-page.component';
import { DataBindingPageComponent } from './pages/data-binding-page/data-binding-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'counter', component: CounterpageComponent },
  { path: 'structural-directives', component: StructuralDirectivesPageComponent },
  { path: 'attribute-directives', component: AttributeDirectivesPageComponent },
  { path: 'data-binding', component: DataBindingPageComponent },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
