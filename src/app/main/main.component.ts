import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent {

  buttontext: String = "ENTER IN THE CREW VEHICLE CENTRAL ";
  screenWidth: number = window.innerWidth;

  ngOnInit(): void {
    this.onResize(); // inizializza con la larghezza attuale
  }

  @HostListener('window:resize', ['$event'])
  onResize(event?: any) {
    this.screenWidth = window.innerWidth;

    if (this.screenWidth < 780) {
      this.buttontext = "ENTER ";   // esempio: testo più corto
    } else {
      this.buttontext = "ENTER IN THE CREW VEHICLE CENTRAL ";
    }
  }

}
