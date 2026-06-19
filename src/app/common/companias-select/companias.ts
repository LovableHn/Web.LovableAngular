import { Component, OnInit, inject, signal,output, input, effect, ChangeDetectionStrategy, model } from '@angular/core';
import { CompaniasService } from './companias.service';
import { SelectModule } from 'primeng/select';
import { Select } from '../../../models/primeng.models/select-primeng-model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-companias',
  imports: [SelectModule,FormsModule],
  templateUrl: './companias.html',
  styleUrl: './companias.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Companias implements OnInit {

  includeInactive = input<boolean>(true);

  protected readonly companiasService = inject(CompaniasService);
  protected readonly companias = signal<Select[]>([]);
  valueInput = model<Select>({} as Select);
  compania = output<any>();
  
  ngOnInit(): void {
    this.getCompanias();
  }

  getCompanias(): void {
    this.companiasService.getCompanias(this.includeInactive()).subscribe((response) => {
      const companias: Select[] = response.data.map((compania: any) => (
        {
          label: compania.DESCRI, 
          value: compania.CODIGO
        }
      ));
      this.companias.set(companias);
      const companiaSeleccionada = companias.find((comp: any) => comp.value == this.valueInput().value);
      this.valueInput.set(companiaSeleccionada || companias[0]);
      this.setCompania();
    });
  }

  setCompania(): void {
    this.compania.emit(this.valueInput());
  }
}
