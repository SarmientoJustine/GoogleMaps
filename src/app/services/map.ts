import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Map {
  private lat: number = 0;
  private lng: number = 0;

  setLatLng(lat: number, lng: number): void {
    this.lat = lat;
    this.lng = lng;
  }

  getLat(): number {
    return this.lat;
  }

  getLng(): number {
    return this.lng;
  }
}
