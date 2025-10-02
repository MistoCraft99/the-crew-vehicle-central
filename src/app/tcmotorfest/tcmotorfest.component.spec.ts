import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TcmotorfestComponent } from './tcmotorfest.component';

describe('TcmotorfestComponent', () => {
  let component: TcmotorfestComponent;
  let fixture: ComponentFixture<TcmotorfestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TcmotorfestComponent]
    });
    fixture = TestBed.createComponent(TcmotorfestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
