import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Subchild } from './subchild';

describe('Subchild', () => {
  let component: Subchild;
  let fixture: ComponentFixture<Subchild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subchild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Subchild);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
