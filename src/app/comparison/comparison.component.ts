import { Component } from '@angular/core';
import { HomeService } from '../services/home.service';
import { TCMotorfestCarModel } from '../models/tcmotorfestcar-model';

@Component({
  selector: 'app-comparison',
  templateUrl: './comparison.component.html',
  styleUrls: ['./comparison.component.css']
})
export class ComparisonComponent {
  carslist: TCMotorfestCarModel[] = [];
  car1: TCMotorfestCarModel | undefined;
  car2: TCMotorfestCarModel | undefined;
  car3: TCMotorfestCarModel | undefined;
  car4: TCMotorfestCarModel | undefined;
  offset = 0;

  constructor(
    private service: HomeService
  ) { }

  ngOnInit() {
    this.service.getAllVehiclesTCMotorfest().subscribe(data => {
      this.carslist = data;
    })
    console.log(this.offset);

  }

  onCarSelect1(id: number) {
    this.service.getVehiclesByID(id).subscribe(data => {
      this.car1 = data;
    })
  }

  onCarSelect2(id: number) {
    this.service.getVehiclesByID(id).subscribe(data => {
      this.car2 = data;
    })
  }

  onCarSelect3(id: number) {
    this.service.getVehiclesByID(id).subscribe(data => {
      this.car3 = data;
    })
  }

  onCarSelect4(id: number) {
    this.service.getVehiclesByID(id).subscribe(data => {
      this.car4 = data;
    })
  }

  nullCar4() {
    this.car4 = undefined;
  }

  nullCar3() {
    if (this.car4 != undefined) {
      this.car3 = this.car4;
      this.car4 = undefined;
    } else if (this.car4 == undefined) {
      this.car3 = undefined;
      this.offset = 25;
    }
  }

  nullCar2() {
    if (this.car3 != undefined && this.car4 != undefined) {
      this.car2 = this.car3;
      this.car3 = this.car4;
      this.car4 = undefined;
    } else if (this.car3 != undefined && this.car4 == undefined && this.offset == 0) {
      this.car2 = this.car3;
      this.car3 = undefined;
      this.offset = 0;
    } else if (this.car3 != undefined && this.car4 == undefined && this.offset == 25) {
      this.car2 = this.car3;
      this.car3 = undefined;
      this.offset = 25;
    } else if (this.car3 == undefined && this.car4 == undefined) {
      this.car2 = undefined;
      this.offset = 0;
    }
  }

  nullCar1() {
    if (this.car2 != undefined && this.car3 != undefined && this.car4 != undefined) {
      this.car1 = this.car2;
      this.car2 = this.car3;
      this.car3 = this.car4;
      this.car4 = undefined;
    } else if (this.car2 != undefined && this.car3 != undefined && this.car4 == undefined) {
      this.car1 = this.car2;
      this.car2 = this.car3;
      this.car3 = undefined;
      this.offset = 0;
    } else if (this.car2 != undefined && this.car3 == undefined && this.car4 == undefined) {
      this.car1 = this.car2;
      this.car2 = undefined;
      this.offset = 0;
    } else if (this.car2 == undefined && this.car3 == undefined && this.car4 == undefined) {
      this.car1 = undefined;
      this.offset = 0;
    }
  }

  next() {
    if (this.offset < 50) this.offset += 25;
  }

  prev() {
    if (this.offset > 0) this.offset -= 25;
  }

}
