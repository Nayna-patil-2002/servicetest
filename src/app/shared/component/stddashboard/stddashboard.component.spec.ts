import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StddashboardComponent } from './stddashboard.component';

describe('StddashboardComponent', () => {
  let component: StddashboardComponent;
  let fixture: ComponentFixture<StddashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StddashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StddashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
