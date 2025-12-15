import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovidashboardComponent } from './movidashboard.component';

describe('MovidashboardComponent', () => {
  let component: MovidashboardComponent;
  let fixture: ComponentFixture<MovidashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovidashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovidashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
