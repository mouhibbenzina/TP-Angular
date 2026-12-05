import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Affiche } from './affiche';

describe('Affiche', () => {
  let component: Affiche;
  let fixture: ComponentFixture<Affiche>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Affiche],
    }).compileComponents();

    fixture = TestBed.createComponent(Affiche);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
