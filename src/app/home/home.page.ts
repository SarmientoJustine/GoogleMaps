import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from '../components/header/header.component';
import { RouterModule } from '@angular/router';
import { CardComponent } from '../components/card/card.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonicModule, HeaderComponent, CardComponent, RouterModule],
})
export class HomePage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
