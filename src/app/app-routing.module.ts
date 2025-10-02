import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { TcmotorfestComponent } from './tcmotorfest/tcmotorfest.component';
import { AboutComponent } from './about/about.component';
import { SummaryComponent } from './summary/summary.component';
import { Summary2Component } from './summary2/summary2.component';
import { Summary3Component } from './summary3/summary3.component';
import { Summary4Component } from './summary4/summary4.component';
import { ComparisonComponent } from './comparison/comparison.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: MainComponent
  },
  {
    path: 'tcmotorfest',
    component: TcmotorfestComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'summary',
    component: SummaryComponent
  },
  {
    path: 'summary2',
    component: Summary2Component
  },
  {
    path: 'summary3',
    component: Summary3Component
  },
  {
    path: 'summary4',
    component: Summary4Component
  },
  {
    path: 'comparison',
    component: ComparisonComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
