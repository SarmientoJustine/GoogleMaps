import { Component, inject, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Students } from 'src/app/services/students';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  imports: [IonicModule],
})
export class CardComponent implements OnInit {
  students = inject(Students).studentList;
  constructor() {}

  ngOnInit() {}
}
