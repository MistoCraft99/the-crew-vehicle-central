import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'nfs-vehicle-center';

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe(event => {

      if (event instanceof NavigationEnd) {
        const body = document.body;
        body.classList.remove('main-bg', 'tcmotorfest-bg');

        if (event.urlAfterRedirects.includes('home')) {
          document.body.style.backgroundImage = "none";
          document.body.style.backgroundColor = "black";
        } else {
          document.body.style.backgroundImage = "url('../assets/images/wallpaper.jpg')";
        }

      }

    });
  }

}
