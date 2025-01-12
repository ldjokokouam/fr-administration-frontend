import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierAssociationComponent } from './modifier-association.component';

describe('ModifierAssociationComponent', () => {
  let component: ModifierAssociationComponent;
  let fixture: ComponentFixture<ModifierAssociationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifierAssociationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifierAssociationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
