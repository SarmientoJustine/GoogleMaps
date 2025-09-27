import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from '../components/header/header.component';
import { CardComponent } from '../components/card/card.component';
import { RouterModule, RouterOutlet } from '@angular/router';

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
  constructor() {}

  ngOnInit() {}
}
