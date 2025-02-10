import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContentChildrenParentComponent } from './Basic-components/data-sharing-methods/@contentChild-children-practices/@contentChildren-decorator/content-children-parent/content-children-parent.component';
//import { ContentParentComponent } from './Basic-components/data-sharing-methods/@contentChild-children-practices/@contentChild-decorator/content-parent/content-parent.component';
//import { ParentComponent } from './Basic-components/data-sharing-methods/@viewChild-children-practice/@viewChildren-decorator/parent/parent.component';
//import { ParentComponent } from './Basic-components/data-sharing-methods/@viewChild-children-practice/@viewChild-decorator/parent/parent.component';
// import {ParentComponent} from '../app/Basic-components/parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,ContentChildrenParentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

}
