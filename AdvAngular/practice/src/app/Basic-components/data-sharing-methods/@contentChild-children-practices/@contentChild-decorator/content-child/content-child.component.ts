import { Component, ContentChild, ElementRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content-child.component.html',
  styleUrl: './content-child.component.css'
})
export class ContentChildComponent {
  @Input() students! : any;

  @ContentChild("color") contentColor! : ElementRef;
  
  ngAfterContentInit(): void {

    //console.log(this.students)
    // //Content Child
    // console.log(this.contentColor);
   this.contentColor.nativeElement.setAttribute('style','color: blue')
  }
}
