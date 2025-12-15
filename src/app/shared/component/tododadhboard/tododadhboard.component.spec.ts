import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TododadhboardComponent } from './tododadhboard.component';

describe('TododadhboardComponent', () => {
  let component: TododadhboardComponent;
  let fixture: ComponentFixture<TododadhboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TododadhboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TododadhboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
