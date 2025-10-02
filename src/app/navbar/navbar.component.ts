import { AfterViewInit, Component, ElementRef, HostListener, Input, OnDestroy, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { HomeService } from '../services/home.service';
import { FilterService } from '../services/filter.service';
import { Dropdown } from 'bootstrap';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  @ViewChild('menuTrigger') menuTrigger!: MatMenuTrigger;
  @ViewChild('menuTrigger2') menuTrigger2!: MatMenuTrigger;
  @ViewChild('dropdownhamburger') dropdownhamburger!: ElementRef<HTMLElement>;
  @ViewChild('dec1') dec1!: MatMenuTrigger;
  @Input() areuinvehicles: boolean = false;

  public screenWidth = window.innerWidth;

  menu1: boolean = true;
  menu2: boolean = false;
  menu3: boolean = false;

  selectedFilter: string = "Brand";

  constructor(
    private service: HomeService,
    private filterService: FilterService
  ) { }

  ngOnInit() {
    this.selectedFilter = "Brand";
    this.filterService.setFilter("Brand");
  }

  ngAfterViewInit() {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.screenWidth = (event.target as Window).innerWidth;
    this.checkScreenSize();
  }

  onFilterChange(option: string) {
    if (option == 'Brand') {
      this.selectedFilter = "Brand";
      this.filterService.setFilter("Brand");
      this.dropdownhamburger.nativeElement.setAttribute("class", "dropdown-menu");
      this.menu1 = true;
      this.menu2 = false;
      this.menu3 = false;
    } else if (option == 'Country') {
      this.selectedFilter = "Country";
      this.filterService.setFilter("Country");
      this.dropdownhamburger.nativeElement.setAttribute("class", "dropdown-menu");
      this.menu1 = true;
      this.menu2 = false;
      this.menu3 = false;
    } else if (option == 'Year') {
      this.selectedFilter = "Year";
      this.filterService.setFilter("Year");
      this.dropdownhamburger.nativeElement.setAttribute("class", "dropdown-menu");
      this.menu1 = true;
      this.menu2 = false;
      this.menu3 = false;
    } else if (option == 'Class') {
      this.selectedFilter = "Class";
      this.filterService.setFilter("Class");
      this.dropdownhamburger.nativeElement.setAttribute("class", "dropdown-menu");
      this.menu1 = true;
      this.menu2 = false;
      this.menu3 = false;
    }
  }

  private checkScreenSize() {
    if (this.screenWidth <= 991) {
      this.menuTrigger.closeMenu();
    }
    if (this.screenWidth >= 992) {
      //this.menuTrigger2.closeMenu();
    }
  }

  ngOnDestroy() {
  }

  avanti(scelta: string) {

    if (scelta == "vehicles") {
      this.menu1 = false;
      this.menu2 = true;
      this.menu3 = false;
    } else if (scelta == "summary") {
      this.menu1 = false;
      this.menu2 = false;
      this.menu3 = true;
    }

  }

  indietro() {
      this.menu1 = true;
      this.menu2 = false;
      this.menu3 = false;
  }

}
