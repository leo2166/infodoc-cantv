/**
 * Determina si la fecha actual corresponde a la temporada navideña
 * (diciembre completo hasta el 6 de enero inclusive, Día de Reyes).
 * A partir del 7 de enero retorna false para restaurar la mariposa 3D.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = enero, 11 = diciembre
  const day = date.getDate();

  if (month === 11) {
    return true;
  }
  if (month === 0 && day <= 6) {
    return true;
  }
  return false;
}
