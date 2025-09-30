import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TATETI } from './tateti';

describe('TATETI', () => {
  let component: TATETI;
  let fixture: ComponentFixture<TATETI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TATETI]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TATETI);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
