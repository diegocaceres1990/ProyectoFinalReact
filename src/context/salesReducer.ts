// Reducer: aqui estan todos los cambios que se le pueden hacer a los datos
import { type SalesAction, type SalesState } from "../types/salesflow";

// Si falta un case en el switch, TypeScript marca error aqui
function assertNever(value: never): never {
  throw new Error(`Accion no contemplada: ${String(value)}`);
}

// Funcion pura: recibe el estado y la accion y devuelve el estado nuevo (sin localStorage ni efectos)
export function salesReducer(state: SalesState, action: SalesAction): SalesState {
  switch (action.type) {
    case "clienteAgregado":
      return { ...state, clientes: [...state.clientes, action.cliente] };

    // Al borrar un cliente tambien borro sus oportunidades, sus cotizaciones y sus tareas
    case "clienteEliminado": {
      const idsOportunidades = state.oportunidades
        .filter((oportunidad) => oportunidad.clienteId === action.id)
        .map((oportunidad) => oportunidad.id);
      return {
        clientes: state.clientes.filter((cliente) => cliente.id !== action.id),
        oportunidades: state.oportunidades.filter((oportunidad) => oportunidad.clienteId !== action.id),
        cotizaciones: state.cotizaciones.filter((cotizacion) => !idsOportunidades.includes(cotizacion.oportunidadId)),
        tareas: state.tareas.filter((tarea) =>
          tarea.relacion.tipo === "cliente"
            ? tarea.relacion.id !== action.id
            : !idsOportunidades.includes(tarea.relacion.id)
        ),
      };
    }

    case "oportunidadAgregada":
      return { ...state, oportunidades: [...state.oportunidades, action.oportunidad] };

    // Mueve la oportunidad de paso (nueva, en negociacion, ganada o perdida)
    case "oportunidadEstadoCambiado":
      return {
        ...state,
        oportunidades: state.oportunidades.map((oportunidad) =>
          oportunidad.id === action.id ? { ...oportunidad, estado: action.estado } : oportunidad
        ),
      };

    // Al borrar una oportunidad tambien se van sus cotizaciones y sus tareas
    case "oportunidadEliminada":
      return {
        ...state,
        oportunidades: state.oportunidades.filter((oportunidad) => oportunidad.id !== action.id),
        cotizaciones: state.cotizaciones.filter((cotizacion) => cotizacion.oportunidadId !== action.id),
        tareas: state.tareas.filter(
          (tarea) => !(tarea.relacion.tipo === "oportunidad" && tarea.relacion.id === action.id)
        ),
      };

    case "cotizacionAgregada":
      return { ...state, cotizaciones: [...state.cotizaciones, action.cotizacion] };

    // Guarda si el cliente acepto o rechazo la cotizacion
    case "cotizacionEstadoCambiado":
      return {
        ...state,
        cotizaciones: state.cotizaciones.map((cotizacion) =>
          cotizacion.id === action.id ? { ...cotizacion, estado: action.estado } : cotizacion
        ),
      };

    case "cotizacionEliminada":
      return { ...state, cotizaciones: state.cotizaciones.filter((cotizacion) => cotizacion.id !== action.id) };

    case "tareaAgregada":
      return { ...state, tareas: [...state.tareas, action.tarea] };

    // Pasa la tarea de pendiente a hecha o al reves
    case "tareaHechaCambiada":
      return {
        ...state,
        tareas: state.tareas.map((tarea) => (tarea.id === action.id ? { ...tarea, hecha: !tarea.hecha } : tarea)),
      };

    case "tareaEliminada":
      return { ...state, tareas: state.tareas.filter((tarea) => tarea.id !== action.id) };

    default:
      return assertNever(action);
  }
}
