import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from '../components/header/header.component';
import { RouterModule, RouterOutlet } from '@angular/router';
import * as L from 'leaflet';
import { Geolocation } from '@capacitor/geolocation';
import { Map as MapService } from '../services/map';

@Component({
  selector: 'app-map',
  templateUrl: './map.page.html',
  styleUrls: ['./map.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HeaderComponent,
    RouterModule,
    RouterOutlet,
    IonicModule,
  ],
})
export class MapPage implements AfterViewInit {
  map!: L.Map; //Declare map property
  showAlert: boolean = false;
  alertMessage: string | undefined;
  alertButtons: any[] = [
    {
      text: 'OK',
      role: 'cancel',
    },
  ];

  async myLatLng() {
    try {
      const myPosition = await Geolocation.getCurrentPosition(); // Get current position
      this.mapService.setLatLng(
        myPosition.coords.latitude,
        myPosition.coords.longitude
      ); // Save to service
      this.initMap();
    } catch (err: any) {
      this.alertMessage = err.message || 'Failed to get location.';
      this.showAlert = true;
    }
  }

  initMap() {
    this.map = L.map('map-container', {
      //Initialize where you want to put the map
      center: [this.mapService.getLat(), this.mapService.getLng()], // use service
      zoom: 13, // where you want to see
    });
    L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png').addTo(
      this.map // what map you want to see
    );

    const myCustomMarker = L.icon({
      iconUrl: 'assets/icon/marker-icon.png', //custom icon
      shadowUrl: 'assets/icon/marker-shadow.png', //custom shadow
    });

    // Initial marker at user's location
    L.marker([this.mapService.getLat(), this.mapService.getLng()], {
      icon: myCustomMarker,
    }).addTo(this.map); // use service

    //  Add another marker at a fixed location (Home)
    this.addMarker(15.52834969842482, 120.87128134489471, myCustomMarker);

    setTimeout(() => {
      this.map.invalidateSize(); // fix map display issue
    }, 200);
  }

  addMarker(lat: number, lng: number, icon?: L.Icon) {
    L.marker([lat, lng], { icon }).addTo(this.map);
  }

  constructor(private mapService: MapService) {}
  /**
   * Waits for the user's location before initializing the map,
   * ensuring the map centers and renders correctly.
   * kasi nung una nagawa na yung map bago magset ng lat lng
   * to make sure na narerender ng maayos yung map antayin muna makuha
   * yung lat lng bago iinitialize yung map
   ngAfterViewInit(): void {
     this.myLatLng();
     this.initMap();
   }
   */
  async ngAfterViewInit(): Promise<void> {
    await this.myLatLng();
  }

  get lat(): number {
    return this.mapService.getLat();
  }

  get lng(): number {
    return this.mapService.getLng();
  }
}
