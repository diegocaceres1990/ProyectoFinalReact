// Provider: junta el reducer con el Context y guarda los cambios en localStorage
import { useReducer, type PropsWithChildren } from "react";
import { datosIniciales } from "../data/datosIniciales";
import { leerGuardado, useGuardarEnLocalStorage } from "../hooks/useLocalStorage";
import { SalesContext } from "./SalesContext";
import { salesReducer } from "./salesReducer";

const CLAVE_GUARDADO = "salesflow-datos";

// Envuelve la app; todo lo que este adentro puede usar useSales()
export function SalesProvider({ children }: PropsWithChildren) {
  // Si ya hay datos guardados arranco con esos, si no con los de ejemplo
  const [state, dispatch] = useReducer(salesReducer, leerGuardado(CLAVE_GUARDADO, datosIniciales));

  useGuardarEnLocalStorage(CLAVE_GUARDADO, state);

  return <SalesContext.Provider value={{ state, dispatch }}>{children}</SalesContext.Provider>;
}
