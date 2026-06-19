import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { PanelMenu } from 'primeng/panelmenu';
import { Button } from 'primeng/button';
import { LayoutService } from '../layout.service';

@Component({
  selector: 'app-sidebar',
  imports: [PanelMenu, Button],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Sidebar {
  private router = inject(Router);
  protected layoutService = inject(LayoutService);

  protected menuItems = computed(() => this.layoutService.getMenuItems()());
  
  constructor(){
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
  }
}

