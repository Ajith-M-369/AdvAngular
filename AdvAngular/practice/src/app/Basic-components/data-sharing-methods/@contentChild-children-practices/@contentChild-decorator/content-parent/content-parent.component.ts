import { Component } from '@angular/core';
import { ContentChildComponent } from '../content-child/content-child.component';


@Component({
  selector: 'app-content-parent',
  standalone: true,
  imports: [ContentChildComponent],
  templateUrl: './content-parent.component.html',
  styleUrl: './content-parent.component.css'
})
export class ContentParentComponent {
  student1 = [
    {'Id' : 1, 'Name': 'Piysuh Deshmukh', 'Address': 'Pune', 'Age': 26}
  ]

  student2 = [
    {'Id' : 2, 'Name': 'Vivek Patil', 'Address': 'Nashik', 'Age': 28}
  ]

  student3 = [
    {'Id' : 2, 'Name': 'Rajeshwar Ahire', 'Address': 'Mumbai', 'Age': 25}
  ]
}
