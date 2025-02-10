import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
 
  @Input() message:string= '';
  @Output() toParent = new EventEmitter<string>();
 
  inputBound:boolean = false;

  ngOnInit(){
    
  }

  sendData(){
    this.toParent.emit('hello from child component using @Output');
  }
}
