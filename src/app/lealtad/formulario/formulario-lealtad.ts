import { Component, ElementRef, ViewChild, OnInit, OnDestroy, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { dateToNumber } from '../../../core/utils/date-utils';
import { LealtadService } from '../lealtad.service';
import { MessageModule } from 'primeng/message';
import { TelInput } from '../../common/tel-input/tel-input';

@Component({
  selector: 'app-formulario-lealtad',
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    DatePickerModule,
    CardModule,
    SelectModule,
    MessageModule,
    TelInput
  ],
  providers: [],
  templateUrl: './formulario-lealtad.html',
  styleUrl: './formulario-lealtad.css',
})


export class FormularioLealtad implements OnInit, OnDestroy {
  captchaToken!: string; // 👈 Dentro de la clase
  form!: FormGroup;
  compania: string | null = null;

  private readonly lealtadService = inject(LealtadService);

  @ViewChild('phoneInput') phoneInput!: ElementRef;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) { }
  ngOnInit(): void {
    window.addEventListener('captchaResolved', this.captchaListener);


    this.compania = this.route.snapshot.params['tienda'];

    this.form = this.fb.group({
      name: ['', Validators.required],
      identification: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      birth_date: [null, Validators.required],
      country_code: [''],
      store_id: [this.compania]
    });
  }
  ngOnDestroy() {
    window.removeEventListener('captchaResolved', this.captchaListener);
  }
  private captchaListener = (event: any) => {
    this.captchaToken = event.detail;
    console.log('Captcha token:', this.captchaToken);
  };

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  async onSubmit() {
    if (!this.compania) {
      return;
    }

    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }
    try {

      const payload = {
        compania: this.compania,
        nombreCliente: this.form.value.name,
        identidad: this.form.value.identification,
        correo: this.form.value.email,
        telefono: this.form.value.phone,
        fechaNacimiento: dateToNumber(this.form.value.birth_date)
      };

      await this.lealtadService.sendForm(payload).subscribe({
        next: (res) => {
          console.log(res)
        }
      });
    } catch (error) {
    }
  }

  comprobarFormulario() {
    console.log(this.form.value);
  }
}