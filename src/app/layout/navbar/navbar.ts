import { Component, ChangeDetectionStrategy, output, inject, computed  } from '@angular/core';
import { Toolbar } from 'primeng/toolbar';
import { Button } from 'primeng/button';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-navbar',
  imports: [Toolbar, Button],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Navbar {
  private readonly themeService = inject(ThemeService);
  
  toggleSidebar = output<void>();
  
  protected readonly currentTheme = this.themeService.getCurrentTheme();
  protected readonly themeIcon = computed(() => 
    this.currentTheme() === 'dark' ? 'pi pi-sun' : 'pi pi-moon'
  );
  protected readonly themeLabel = computed(() => 
    this.currentTheme() === 'dark' ? 'Modo claro' : 'Modo oscuro'
  );

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
