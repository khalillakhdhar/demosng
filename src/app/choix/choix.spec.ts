import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Choix } from './choix';

describe('Choix', () => {
  let component: Choix;
  let fixture: ComponentFixture<Choix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Choix],
    }).compileComponents();

    fixture = TestBed.createComponent(Choix);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
