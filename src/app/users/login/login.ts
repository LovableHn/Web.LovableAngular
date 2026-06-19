import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../login.service';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { GalleriaModule } from 'primeng/galleria';
import { MessageModule } from 'primeng/message';
@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    InputGroupModule,
    InputGroupAddonModule,
    GalleriaModule,
    MessageModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly loginService = inject(LoginService);
  private readonly router = inject(Router);

  protected readonly carouselImages = signal<string[]>([
    '/img/login-carrousel/loginbg1.jpg',
    '/img/login-carrousel/loginbg2.jpg',
    '/img/login-carrousel/loginbg3.jpg',
    '/img/login-carrousel/loginbg4.jpg',
    '/img/login-carrousel/loginbg5.jpg',
    '/img/login-carrousel/loginbg6.jpg',
    '/img/login-carrousel/loginbg7.jpg'
  ]);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');

  protected readonly loginForm = this.fb.nonNullable.group({
    user: ['', Validators.required],
    password: ['', Validators.required]
  });

  protected onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    const user = this.loginForm.controls.user.value.toUpperCase();
    const password = this.loginForm.controls.password.value;

    this.loginService.getAccess(user, password).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.code === 200 && res.data && res.data.length > 0) {
          const userData = res.data[0];
          localStorage.setItem('userData', JSON.stringify(userData));

          if (userData.PROVE1 !== 0 && userData.PROVE2 !== 0) {
            // Proveedores route behavior
            this.router.navigate(['/']);
          } else {
            // Standard Nivel 1 route logic (to home)
            this.router.navigate(['/inicio']);
          }
        } else {
          this.errorMessage.set('El usuario y/o la contraseña son incorrectos.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Ocurrió un error al intentar iniciar sesión.');
      }
    });
  }

  isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);
    return control?.invalid && (control.touched);
  }
}
