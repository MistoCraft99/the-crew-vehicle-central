import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Summary4Component } from './summary4.component';

describe('Summary4Component', () => {
  let component: Summary4Component;
  let fixture: ComponentFixture<Summary4Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Summary4Component]
    });
    fixture = TestBed.createComponent(Summary4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
