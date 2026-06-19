import { Component, forwardRef, signal, ChangeDetectionStrategy, inject, OnInit, computed } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { HttpClient } from '@angular/common/http';
import { Select } from 'primeng/select';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMask } from 'primeng/inputmask';

import { forkJoin } from 'rxjs';

export interface Country {
  nameES: string;
  nameEN: string;
  iso2: string;
  iso3: string;
  phoneCode: string;
}

@Component({
  selector: 'app-tel-input',
  imports: [FormsModule, Select, InputTextModule, InputGroupModule, InputGroupAddonModule, InputMask],
  templateUrl: './tel-input.html',
  styleUrl: './tel-input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TelInput),
      multi: true
    }
  ]
})
export class TelInput implements OnInit, ControlValueAccessor {
  private http = inject(HttpClient);

  countries = signal<Country[]>([]);
  masks = signal<Record<string, string[]>>({});

  selectedCountry = signal<Country | null>(null);
  phoneNumber = signal<string>('');

  disabled = signal<boolean>(false);

  private onChange: (value: string) => void = () => { };
  private onTouched: () => void = () => { };
  private pendingValue: string | null = null;

  currentMask = computed(() => {
    const country = this.selectedCountry();
    if (!country) return null;
    const iso2 = country.iso2.toLowerCase();
    const maskList = this.masks()[iso2];
    if (maskList && maskList.length > 0) {
      return maskList[0].replace(/#/g, '9');
    }
    return null;
  });

  ngOnInit() {
    forkJoin({
      countries: this.http.get<Country[]>('assets/paises/countries.json'),
      masks: this.http.get<Record<string, string[]>>('assets/paises/mask.json')
    }).subscribe({
      next: ({ countries, masks }) => {
        this.masks.set(masks);
        this.countries.set(countries);

        if (this.pendingValue) {
          this.parseValue(this.pendingValue);
          this.pendingValue = null;
        } else if (!this.selectedCountry() && countries.length > 0) {
          const hn = countries.find(c => c.iso2 === 'HN');
          this.selectedCountry.set(hn || countries[0]);
        }
      },
      error: (err) => console.error('Error loading data:', err)
    });
  }

  writeValue(value: string | null): void {
    if (value) {
      if (this.countries().length > 0) {
        this.parseValue(value);
      } else {
        this.pendingValue = value;
      }
    } else {
      this.phoneNumber.set('');
      const data = this.countries();
      if (data.length > 0) {
        const hn = data.find(c => c.iso2 === 'HN');
        this.selectedCountry.set(hn || data[0]);
      }
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  onCountryChange(event: any) {
    this.selectedCountry.set(event.value);
    // Remove formatting characters from the number to try to fit into the new format
    let currentRaw = this.phoneNumber() || '';
    currentRaw = currentRaw.replace(/\D/g, '');
    this.phoneNumber.set(currentRaw);
    this.emitValue();
  }

  onPhoneChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.phoneNumber.set(input.value);
    this.emitValue();
  }

  onPhoneChangeValue(val: string) {
    this.phoneNumber.set(val || '');
    this.emitValue();
  }

  onBlur() {
    this.onTouched();
  }

  private emitValue() {
    const code = this.selectedCountry()?.phoneCode?.replace(/\D/g, '') || '';
    const num = this.phoneNumber() || '';
    // if using unmask, num is just numbers.
    const cleanNum = num.replace(/\D/g, '');
    const formatted = code && cleanNum ? `+${code}${cleanNum}` : cleanNum;
    this.onChange(formatted);
  }

  private parseValue(value: string) {
    const cleanValue = value.replace(/\s+/g, '');
    const countriesList = this.countries();

    let bestMatch: Country | null = null;
    let bestCode = '';

    for (const country of countriesList) {
      const codeToCheck = `+${country.phoneCode.replace(/\D/g, '')}`;
      if (cleanValue.startsWith(codeToCheck) && codeToCheck.length > bestCode.length) {
        bestCode = codeToCheck;
        bestMatch = country;
      }
    }

    if (bestMatch) {
      this.selectedCountry.set(bestMatch);
      // set the raw number only so it fits into the mask well
      this.phoneNumber.set(cleanValue.substring(bestCode.length).replace(/\D/g, ''));
    } else {
      this.phoneNumber.set(cleanValue.replace(/^\+/, '').replace(/\D/g, ''));
    }
  }
}
