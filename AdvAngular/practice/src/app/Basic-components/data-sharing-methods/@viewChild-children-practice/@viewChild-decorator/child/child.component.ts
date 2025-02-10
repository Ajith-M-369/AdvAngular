import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  //property sharing using @viewChild
  message:string = 'A Message from child using @viewChild method';

  changeMessage(){
    this.message = 'Hello i have been modidified by using @ViewChild decorator'
  }
}
