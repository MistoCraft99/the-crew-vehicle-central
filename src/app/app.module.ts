import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { HttpClientModule } from '@angular/common/http';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogModule, MatDialogTitle } from '@angular/material/dialog';
import { OverlayModule } from '@angular/cdk/overlay';
import { FooterComponent } from './footer/footer.component';
import { MainComponent } from './main/main.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import { TcmotorfestComponent } from './tcmotorfest/tcmotorfest.component';
import { AboutComponent } from './about/about.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { SummaryComponent } from './summary/summary.component';
import { Summary2Component } from './summary2/summary2.component';
import { Summary3Component } from './summary3/summary3.component';
import { Summary4Component } from './summary4/summary4.component';
import { ComparisonComponent } from './comparison/comparison.component';
import { DialogVideoComponent } from './dialog-video/dialog-video.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    MainComponent,
    TcmotorfestComponent,
    AboutComponent,
    SummaryComponent,
    Summary2Component,
    Summary3Component,
    Summary4Component,
    ComparisonComponent,
    DialogVideoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSlideToggleModule,
    MatMenuModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatCardModule,
    HttpClientModule,
    MatDividerModule,
    MatTooltipModule,
    MatDialogModule,
    OverlayModule,
    MatProgressBarModule,
    MatSidenavModule,
    MatListModule,
    MatPaginatorModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
