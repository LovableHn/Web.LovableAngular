/**
 * Convierte un objeto Date a un número en formato YYYYMMDD
 * @param date Objeto Date a convertir
 * @returns Número en formato YYYYMMDD (ej: 20260106 para 6 de enero de 2026)
 */
export function dateToNumber(date: Date | null | undefined): number {
  if (!date) {
    return 0;
  }
  
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  
  return Number(`${year}${month}${day}`);
}

/**
 * Convierte una fecha en formato DD/MM/YYYY o YYYYMMDD a un objeto Date
 * @param dateInput Fecha en formato DD/MM/YYYY (ej: "18/12/2025") o YYYYMMDD (ej: 20251218)
 * @returns Objeto Date o null si la fecha no es válida
 */
export function numberToDate(dateInput: string | number | null | undefined): Date | null {
  if (!dateInput) {
    return null;
  }
  
  const dateStr = dateInput.toString().trim();
  
  // Intentar parsear formato DD/MM/YYYY
  const ddMMyyyyPattern = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
  const match = dateStr.match(ddMMyyyyPattern);
  
  if (match) {
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10) - 1; // Los meses en Date son 0-indexados
    const year = parseInt(match[3], 10);
    
    const date = new Date(year, month, day);
    
    // Validar que la fecha sea válida
    if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
      return date;
    }
    return null;
  }
  
  // Intentar parsear formato YYYYMMDD (por compatibilidad)
  if (dateStr.length === 8 && /^\d+$/.test(dateStr)) {
    const year = parseInt(dateStr.substring(0, 4), 10);
    const month = parseInt(dateStr.substring(4, 6), 10) - 1; // Los meses en Date son 0-indexados
    const day = parseInt(dateStr.substring(6, 8), 10);
    
    const date = new Date(year, month, day);
    
    // Validar que la fecha sea válida
    if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
      return date;
    }
  }
  
  return null;
}

