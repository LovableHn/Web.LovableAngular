import { Injectable, signal, inject, effect } from '@angular/core';
import { ThemeProvider   } from 'primeng/config';
import { DOCUMENT } from '@angular/common'; 
import Aura from '@primeuix/themes/aura';


type ThemeMode = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  primeNgConfig = inject(ThemeProvider );

  private readonly currentTheme = signal<ThemeMode>(this.getStoredTheme());

  constructor() {
    // Inicializar tema desde localStorage o usar el valor por defecto
    this.currentTheme.set(this.getStoredTheme());

    // Efecto para aplicar cambios de tema
    effect(() => {
      const theme = this.currentTheme();
      this.applyTheme(theme);
      this.storeTheme(theme);
    });
  }

  getCurrentTheme() {
    return this.currentTheme.asReadonly();
  }

  toggleTheme(): void {
    this.currentTheme.update(current => current === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: ThemeMode): void {
    this.currentTheme.set(theme);
  }

  private applyTheme(theme: ThemeMode): void {
    const htmlElement = this.document.documentElement;
    const bodyElement = this.document.body;
    const appRoot = this.document.querySelector('app-root');

    // Cambiar data-bs-theme en html, body y app-root
    htmlElement.setAttribute('data-bs-theme', theme);
    if (bodyElement) {
      bodyElement.setAttribute('data-bs-theme', theme);
    }
    if (appRoot) {
      appRoot.setAttribute('data-bs-theme', theme);
    }

    this.primeNgConfig.setThemeConfig({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: theme === 'dark',
          cssLayer: true
        }
      }
    });
  }

  private getStoredTheme(): ThemeMode {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem('app-theme');
      if (stored === 'dark' || stored === 'light') {
        return stored;
      }
    }
    return 'dark';
  }

  private storeTheme(theme: ThemeMode): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('app-theme', theme);
    }
  }
}

