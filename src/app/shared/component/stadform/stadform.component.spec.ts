import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StadformComponent } from './stadform.component';

describe('StadformComponent', () => {
  let component: StadformComponent;
  let fixture: ComponentFixture<StadformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StadformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StadformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
