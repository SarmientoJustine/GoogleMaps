import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from '../components/header/header.component';
import { CardComponent } from '../components/card/card.component';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Map as MapService } from '../services/map';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    HeaderComponent,
    CardComponent,
    RouterModule,
    RouterOutlet,
  ],
})
export class AboutPage implements OnInit {
  myOwnTitle = signal('Aboutzzz');
  lat: number = 0;
  lng: number = 0;

  constructor(private mapService: MapService) {
    this.lat = this.mapService.getLat();
    this.lng = this.mapService.getLng();
  }

  ngOnInit() {}
}
