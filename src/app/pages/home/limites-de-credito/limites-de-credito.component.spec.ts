import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LimitesDeCreditoComponent } from './limites-de-credito.component';

describe('LimitesDeCreditoComponent', () => {
  let component: LimitesDeCreditoComponent;
  let fixture: ComponentFixture<LimitesDeCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LimitesDeCreditoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LimitesDeCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
