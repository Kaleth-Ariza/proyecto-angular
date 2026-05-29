import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rifas } from './rifas';

describe('Rifas', () => {
  let component: Rifas;
  let fixture: ComponentFixture<Rifas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rifas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rifas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
