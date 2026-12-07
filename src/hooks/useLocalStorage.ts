// Guardado en localStorage para que los datos no se pierdan al recargar la pagina
import { useEffect } from "react";

// Lee lo guardado; si no hay nada (o esta danado) uso el valor inicial
export function leerGuardado<T>(clave: string, valorInicial: T): T {
  const guardado = localStorage.getItem(clave);
  if (!guardado) return valorInicial;
  try {
    return JSON.parse(guardado);
  } catch {
    return valorInicial;
  }
}

// Hook generico: cada vez que cambia el valor lo vuelvo a guardar.
// Va en un useEffect porque escribir en localStorage es un efecto y no va dentro del reducer
export function useGuardarEnLocalStorage<T>(clave: string, valor: T) {
  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor));
  }, [clave, valor]);
}
