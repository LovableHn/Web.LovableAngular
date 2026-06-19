import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { Button } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  imports: [CommonModule, Card, Button, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  userName = 'Administrador';

  recentScreens = [
    { title: 'Consulta ZLO0061P', description: 'Analisis de informacion', link: '/consulta/ZLO0061P' },
    { title: 'Consulta ZLO0013P', description: 'Shopify', link: '/consulta/ZLO0013P' }
  ];
}
