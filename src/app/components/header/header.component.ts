import { Component, input, OnInit, signal } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [IonicModule],
})
export class HeaderComponent implements OnInit {
  title = input('COPYCATss');
  constructor() {}

  ngOnInit() {}
}
