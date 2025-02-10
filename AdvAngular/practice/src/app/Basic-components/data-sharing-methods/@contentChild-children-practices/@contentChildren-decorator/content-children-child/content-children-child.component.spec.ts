import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentChildrenChildComponent } from './content-children-child.component';

describe('ContentChildrenChildComponent', () => {
  let component: ContentChildrenChildComponent;
  let fixture: ComponentFixture<ContentChildrenChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentChildrenChildComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentChildrenChildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
