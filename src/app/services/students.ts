import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Students {
  studentList = signal([
    {
      id: 1,
      name: 'John Doe',
      status: 'Regular',
    },
    {
      id: 2,
      name: 'Jane Smith',
      status: 'Irregular',
    },
    {
      id: 3,
      name: 'Alice Johnson',
      status: 'Regular',
    },
  ]);
}
