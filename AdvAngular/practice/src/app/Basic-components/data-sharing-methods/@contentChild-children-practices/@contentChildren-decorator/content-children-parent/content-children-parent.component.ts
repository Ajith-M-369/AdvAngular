import { Component } from '@angular/core';
import { ContentChildrenChildComponent } from '../content-children-child/content-children-child.component';

@Component({
  selector: 'app-content-children-parent',
  standalone: true,
  imports: [ContentChildrenChildComponent],
  templateUrl: './content-children-parent.component.html',
  styleUrl: './content-children-parent.component.css'
})
export class ContentChildrenParentComponent {

}
