import { Component } from '@angular/core';
import { HomeService } from '../services/home.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.css']
})
export class SummaryComponent {
  allSt1: number = 0;
  allSt2: number = 0;
  allDrift: number = 0;
  allRacing: number = 0;
  allDragster: number = 0;
  allHypercar: number = 0;
  allAlphagp: number = 0;
  allMotocross: number = 0;
  allRallyraid: number = 0;
  allDemolition: number = 0;
  allRally: number = 0;
  allMonster: number = 0;
  allPowerboat: number = 0;
  allPlane: number = 0;
  allHelicopter: number = 0;
  allJet: number = 0;

  constructor(
    private service: HomeService
  ) { }

  ngOnInit() {

    this.service.getAllVehiclesTCMotorfestST1().subscribe(data => {
      this.allSt1 = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestST2().subscribe(data => {
      this.allSt2 = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestDrift().subscribe(data => {
      this.allDrift = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestRacing().subscribe(data => {
      this.allRacing = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestDragster().subscribe(data => {
      this.allDragster = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestHypercar().subscribe(data => {
      this.allHypercar = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestAlphaGP().subscribe(data => {
      this.allAlphagp = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestMotocross().subscribe(data => {
      this.allMotocross = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestRallyRaid().subscribe(data => {
      this.allRallyraid = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestDemolition().subscribe(data => {
      this.allDemolition = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestRally().subscribe(data => {
      this.allRally = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestMonster().subscribe(data => {
      this.allMonster = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestPowerboat().subscribe(data => {
      this.allPowerboat = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestPlane().subscribe(data => {
      this.allPlane = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestHelicopter().subscribe(data => {
      this.allHelicopter = data.length;
    });
    
    this.service.getAllVehiclesTCMotorfestJet().subscribe(data => {
      this.allJet = data.length;
    });

    
  }

}
