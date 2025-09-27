import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-navi',
  templateUrl: './navi.component.html',
  styleUrls: ['./navi.component.scss'],
  imports: [IonicModule, RouterModule],
})
export class NaviComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
