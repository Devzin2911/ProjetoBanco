import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerExtratoComponent } from './ver-extrato.component';

describe('VerExtratoComponent', () => {
  let component: VerExtratoComponent;
  let fixture: ComponentFixture<VerExtratoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerExtratoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerExtratoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
