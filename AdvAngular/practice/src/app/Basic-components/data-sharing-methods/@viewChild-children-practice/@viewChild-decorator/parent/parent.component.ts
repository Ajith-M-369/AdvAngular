import { AfterViewInit, Component, ElementRef, viewChild, ViewChild,  } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent implements AfterViewInit{
  //delaring @viewChild 
  //accessing same component template using @viewChild NOTE: to access this element must and should render in the DOM if not we cannot access that.
  //this is can be done by the elementReference by declaring ElementRef.
  @ViewChild('refData', { static: true }) refData!: ElementRef;
  data:any;

  //Now we will call another component with component which is child component in this same folder reference by using @ViewChild
  //when we using component Reference in paranthesis of ViewChild(ChildComponent) declare this way dont give in the string format like 'ChildComponent'
  @ViewChild(ChildComponent,{static: false}) ChildComp! : ChildComponent;
  //now we will access another component properties using above method.
  childData:string = '';

  //Now we will access methods that are present in the children component

  dataSharing(){
    this.data = this.refData.nativeElement.value;
    this.childData = this.ChildComp.message;
  }

  accessMethodInChild(){
    this.ChildComp.changeMessage();
    this.childData = this.ChildComp.message;
  }

  ngAfterViewInit() {
    //this.childData = this.ChildComp.message;
  }

}
