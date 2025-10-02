import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Summary3Component } from './summary3.component';

describe('Summary3Component', () => {
  let component: Summary3Component;
  let fixture: ComponentFixture<Summary3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Summary3Component]
    });
    fixture = TestBed.createComponent(Summary3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
