import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

// Angular 22 zoneless: sin zone.js ni zone.js/testing; TestBed usa el
// scheduler zoneless (provideZonelessChangeDetection) por defecto.
getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());

/**
 * Mocks basicos del DOM
 */
Object.defineProperty(window, 'CSS', { value: null });

Object.defineProperty(document, 'doctype', {
  value: '<!DOCTYPE html>',
});

Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    display: 'none',
    appearance: ['-webkit-appearance'],
  }),
});
