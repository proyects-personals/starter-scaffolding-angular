import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { GuideScreenComponent } from './guide-screen.component';

describe('GuideScreenComponent', () => {
  let component: GuideScreenComponent;
  let fixture: ComponentFixture<GuideScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuideScreenComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(GuideScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deberia crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('deberia renderizar el titulo de la guia', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Guia de inicio');
  });

  it('deberia exponer los pasos del patron de pages', () => {
    const steps: () => string[] = component['steps'];
    expect(steps().length).toBe(4);
  });
});
