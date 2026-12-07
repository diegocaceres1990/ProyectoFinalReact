// Context tipado y el hook useSales para leer los datos desde cualquier componente
import { createContext, useContext, type Dispatch } from "react";
import { type SalesAction, type SalesState } from "../types/salesflow";

// Lo que comparte el Provider: el estado y el dispatch del reducer
type SalesContextValue = {
  state: SalesState;
  dispatch: Dispatch<SalesAction>;
};

// Empieza en null; el valor real lo pone SalesProvider
export const SalesContext = createContext<SalesContextValue | null>(null);

// Si alguien usa el hook fuera del Provider lanzo un error claro
export function useSales() {
  const value = useContext(SalesContext);
  if (!value) {
    throw new Error("useSales requiere SalesProvider");
  }
  return value;
}
