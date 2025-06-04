import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JogoTema1Page } from './jogo-tema-1.page';

describe('JogoTema1Page', () => {
  let component: JogoTema1Page;
  let fixture: ComponentFixture<JogoTema1Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(JogoTema1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
