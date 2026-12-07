// Muestra un numero como dinero en quetzales con dos decimales
export function quetzales(valor: number): string {
  return `Q ${valor.toFixed(2)}`;
}
