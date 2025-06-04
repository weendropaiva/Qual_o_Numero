import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NomeUsuarioPage } from './nome-usuario.page';

describe('NomeUsuarioPage', () => {
  let component: NomeUsuarioPage;
  let fixture: ComponentFixture<NomeUsuarioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NomeUsuarioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
