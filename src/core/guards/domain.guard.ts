import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class DomainGuard implements CanActivate {
  private platformId = inject(PLATFORM_ID);
  constructor(private router: Router) {}

  canActivate(): boolean {

    if (isPlatformBrowser(this.platformId)) {

      const host = location.hostname; 

      if (host === 'programalealtad.lovable.com.hn') {
        this.router.navigate(['/formulario']);
        return false;
      }

      // En localhost u otros dominios: permitir navegación normal
      return true;
    }

    return true;
  }
}