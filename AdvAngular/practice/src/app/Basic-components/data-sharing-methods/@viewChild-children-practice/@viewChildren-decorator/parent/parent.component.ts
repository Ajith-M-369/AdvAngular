import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import {ChildComponent} from '../child/child.component'

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {

  /**
   * NOTE :@ViewChild and @ViewChildren will works as same only one major difference is @ViewChild will take only one reference it might be element ref or 
   * component ref where as @ViewChildren will give you access to select multiple references using QueryList. it also follows same principle to access those 
   * elements they must be rendere in the DOM.
   */

  //the below method is used for the rendering the Element refs in the same component templates.
  @ViewChildren('info') information! : QueryList<ElementRef>;
  data:any = [];

  @ViewChildren(ChildComponent) childComp! : QueryList<ChildComponent>;

  //Here we manuculate the components using queryList by using component ref
  submit(){
    this.information.forEach((x) => {
      this.data.push(x.nativeElement.value);
    });
  }

  ngAfterViewInit(){
    this.childComp.forEach((x:any, index) => {
      alert(`Child Message is :  ${x.message} at the Index is ${index + 1}`);
    })
  }

}
