import { ChangeDetectionStrategy, Component, EventEmitter, inject, Output } from '@angular/core';
import { TCMotorfestCarModel } from '../models/tcmotorfestcar-model';
import { HomeService } from '../services/home.service';
import { FilterService } from '../services/filter.service';
import { PageEvent } from '@angular/material/paginator';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { DialogVideoComponent } from '../dialog-video/dialog-video.component';

@Component({
  selector: 'app-tcmotorfest',
  templateUrl: './tcmotorfest.component.html',
  styleUrls: ['./tcmotorfest.component.css']
})
export class TcmotorfestComponent {
  public tcmotorfestcars: TCMotorfestCarModel[] = [];
  public allbrands: String[] = [];
  public allcountries: String[] = [];
  readonly dialog = inject(MatDialog);

  isST1 = true;
  isST2 = false;
  isDrift = false;
  isRacing = false;
  isDragster = false;
  isHypercar = false;
  isAlphaGP = false;
  isMotocross = false;
  isRallyRaid = false;
  isDemolition = false;
  isRally = false;
  isMonster = false;
  isPowerboat = false;
  isPlane = false;
  isHelicopter = false;
  isJet = false;

  is1930s = true;
  is1940s = false;
  is1950s = true;
  is1960s = false;
  is1970s = true;
  is1980s = false;
  is1990s = true;
  is2000s = false;
  is2010s = true;
  is2020s = false;

  isOpen = false;
  itemTitle = "STREET TIER 1";
  brandTitle: String = "ABARTH";
  countryTitle: String = "Austria";
  yearTitle = "1930s";
  openCardIndex: number | null = null;

  pagedCards: TCMotorfestCarModel[] = [];

  pageSize = 30;
  pageIndex = 0;

  filter: string = "Brand";

  constructor(
    private service: HomeService,
    private filterService: FilterService
  ) { }

  ngOnInit() {

    this.filterService.currentFilter$.subscribe(f => {
      this.filter = f;

      if (f == "Brand") {
        this.service.getVehiclesByBrand(this.brandTitle).subscribe(data => {
          this.tcmotorfestcars = data;
          this.updatePagedCards();
        })
        this.service.getAllBrands().subscribe(data => {
          this.allbrands = data;

        })
      } else if (f == "Class") {
        this.onClassChange(this.itemTitle);
      } else if (f == "Country") {
        this.service.getVehiclesByCountry(this.countryTitle).subscribe(data => {
          this.tcmotorfestcars = data;
          this.updatePagedCards();
        })
        this.service.getAllCountries().subscribe(data => {
          this.allcountries = data;
        })
      } else if (f == "Year") {
        this.onYearChange(this.yearTitle);
      }

    });

  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePagedCards();
    this.closeOverlay();
  }

  updatePagedCards() {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedCards = this.tcmotorfestcars.slice(startIndex, endIndex);
  }

  toggleCard(index: number) {
    if (this.openCardIndex === index) {
      this.openCardIndex = -1;
    } else {
      this.openCardIndex = index;
    }
  }

  closeOverlay() {
    this.openCardIndex = null;

  }

  onBrandChange(option: String) {

    this.brandTitle = option;
    this.service.getVehiclesByBrand(option).subscribe(data => {
      this.tcmotorfestcars = data;
      this.updatePagedCards();
    })
    this.closeOverlay();

  }

  onCountryChange(option: String) {

    this.countryTitle = option;
    this.service.getVehiclesByCountry(option).subscribe(data => {
      this.tcmotorfestcars = data;
      this.updatePagedCards();
    })
    this.closeOverlay();

  }

  onYearChange(option: string) {

    if (option == "1930s") {
      this.yearTitle = "1930s"
      this.is1930s = true;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1930s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1940s") {
      this.yearTitle = "1940s"
      this.is1930s = false;
      this.is1940s = true;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1940s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1950s") {
      this.yearTitle = "1950s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = true;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1950s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1960s") {
      this.yearTitle = "1960s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = true;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1960s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1970s") {
      this.yearTitle = "1970s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = true;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1970s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1980s") {
      this.yearTitle = "1980s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = true;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1980s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "1990s") {
      this.yearTitle = "1990s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = true;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get1990s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "2000s") {
      this.yearTitle = "2000s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = true;
      this.is2010s = false;
      this.is2020s = false;
      this.service.get2000s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "2010s") {
      this.yearTitle = "2010s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = true;
      this.is2020s = false;
      this.service.get2010s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option == "2020s") {
      this.yearTitle = "2020s"
      this.is1930s = false;
      this.is1940s = false;
      this.is1950s = false;
      this.is1960s = false;
      this.is1970s = false;
      this.is1980s = false;
      this.is1990s = false;
      this.is2000s = false;
      this.is2010s = false;
      this.is2020s = true;
      this.service.get2020s().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    }

  }

  onClassChange(option: string) {

    if (option === 'STREET TIER 1') {
      this.itemTitle = option;
      this.isST1 = true;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestST1().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'STREET TIER 2') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = true;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestST2().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'DRIFT') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = true;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestDrift().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'RACING') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = true;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestRacing().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'DRAGSTER') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = true;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestDragster().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'HYPERCAR') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = true;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestHypercar().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'ALPHA GP') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = true;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestAlphaGP().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'MOTOCROSS') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = true;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestMotocross().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'RALLY RAID') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = true;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestRallyRaid().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'DEMOLITION') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = true;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestDemolition().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'RALLY') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = true;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestRally().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'MONSTER') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = true;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestMonster().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'POWERBOAT') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = true;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestPowerboat().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'PLANE') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = true;
      this.isHelicopter = false;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestPlane().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'HELICOPTER') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = true;
      this.isJet = false;
      this.service.getAllVehiclesTCMotorfestHelicopter().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    } else if (option === 'JET') {
      this.itemTitle = option;
      this.isST1 = false;
      this.isST2 = false;
      this.isDrift = false;
      this.isRacing = false;
      this.isDragster = false;
      this.isHypercar = false;
      this.isAlphaGP = false;
      this.isMotocross = false;
      this.isRallyRaid = false;
      this.isDemolition = false;
      this.isRally = false;
      this.isMonster = false;
      this.isPowerboat = false;
      this.isPlane = false;
      this.isHelicopter = false;
      this.isJet = true;
      this.service.getAllVehiclesTCMotorfestJet().subscribe(data => {
        this.tcmotorfestcars = data;
        this.updatePagedCards();
      })
      this.closeOverlay();
    }

  }

  openDialog(url: string) {
    const dialogRef = this.dialog.open(DialogVideoComponent, {
      data: { videoUrl: url }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });

  }

}