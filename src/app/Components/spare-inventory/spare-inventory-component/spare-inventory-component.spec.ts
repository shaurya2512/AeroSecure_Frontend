import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpareInventoryComponent } from './spare-inventory-component';

describe('SpareInventoryComponent', () => {
  let component: SpareInventoryComponent;
  let fixture: ComponentFixture<SpareInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpareInventoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpareInventoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
