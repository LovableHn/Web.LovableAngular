import { Component, ChangeDetectionStrategy, inject, computed, OnInit } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from '../layout.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [Navbar, Sidebar, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayout implements OnInit {
  protected layoutService = inject(LayoutService);
  private router = inject(Router);


  protected drawerOpened = computed(() => this.layoutService.getDrawerOpened()());
  theme: string = "dark";


  ngOnInit(): void {
  }

  toggleDrawer(): void {
    this.layoutService.toggleDrawer();
  }
}
