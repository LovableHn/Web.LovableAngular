import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatNumberTable'
})
export class FormatNumberTablePipe implements PipeTransform {
  transform(value: any): string {
    if (value === null || value === undefined || value === '' || value === '&#160;') {
      return '';
    }
    if (typeof value === 'string' && value.includes('&#160;')) {
      return '';
    }
    if (typeof value === 'string' && value.trim() === '') {
      return '0';
    }
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numValue)) {
      return value?.toString() || '';
    }
    // Se eliminó la validación que devolvía '' cuando el valor era 0
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: numValue % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    }).format(numValue);
  }
}

