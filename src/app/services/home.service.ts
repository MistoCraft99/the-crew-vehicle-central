import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TCMotorfestCarModel } from '../models/tcmotorfestcar-model';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(
    private http: HttpClient
  ) { }

  getAllVehiclesTCMotorfest(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/vehicles`);
  }

  getVehiclesByID(id: number): Observable<TCMotorfestCarModel> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel>(`/api/v1/tcmotorfestcars/by-id/${id}`);
  }

  getAllVehiclesTCMotorfestST1(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/st1`);
  }

  getAllVehiclesTCMotorfestST2(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/st2`);
  }
  
  getAllVehiclesTCMotorfestDrift(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/drift`);
  }

  getAllVehiclesTCMotorfestRacing(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/racing`);
  }

  getAllVehiclesTCMotorfestDragster(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/dragster`);
  }

  getAllVehiclesTCMotorfestHypercar(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/hypercar`);
  }

  getAllVehiclesTCMotorfestAlphaGP(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/alphagp`);
  }

  getAllVehiclesTCMotorfestMotocross(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/motocross`);
  }

  getAllVehiclesTCMotorfestRallyRaid(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/rallyraid`);
  }

  getAllVehiclesTCMotorfestDemolition(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/demolition`);
  }

  getAllVehiclesTCMotorfestRally(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/rally`);
  }

  getAllVehiclesTCMotorfestMonster(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/monster`);
  }

  getAllVehiclesTCMotorfestPowerboat(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/powerboat`);
  }

  getAllVehiclesTCMotorfestPlane(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/plane`);
  }

  getAllVehiclesTCMotorfestHelicopter(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/helicopter`);
  }

  getAllVehiclesTCMotorfestJet(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/jet`);
  }

  getAllBrands(): Observable<String[]> {
    const languageCode = 'IT';
    return this.http.get<String[]>(`/api/v1/tcmotorfestcars/brands`);
  }

  getVehiclesByBrand(logo: String): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/by-logo/${logo}`);
  }

  getAllCountries(): Observable<String[]> {
    const languageCode = 'IT';
    return this.http.get<String[]>(`/api/v1/tcmotorfestcars/countries`);
  }

  getVehiclesByCountry(country: String): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/by-country/${country}`);
  }

  get1930s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1930s`);
  }

  get1940s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1940s`);
  }

  get1950s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1950s`);
  }

  get1960s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1960s`);
  }

  get1970s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1970s`);
  }

  get1980s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1980s`);
  }

  get1990s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/1990s`);
  }

  get2000s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/2000s`);
  }

  get2010s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/2010s`);
  }

  get2020s(): Observable<TCMotorfestCarModel[]> {
    const languageCode = 'IT';
    return this.http.get<TCMotorfestCarModel[]>(`/api/v1/tcmotorfestcars/2020s`);
  }

}
