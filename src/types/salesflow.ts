// Tipos de toda la app: clientes, oportunidades, cotizaciones, tareas y acciones del reducer

// Canales por donde llega un cliente. Con as const saco la union de literales
export const canales = ["Telefono", "Redes sociales", "Correo", "WhatsApp"] as const;
export type Canal = typeof canales[number];

// Pasos de una oportunidad, desde que entra hasta que se gana o se pierde
export const estadosOportunidad = ["Nueva", "En negociacion", "Ganada", "Perdida"] as const;
export type EstadoOportunidad = typeof estadosOportunidad[number];

// Respuesta del cliente a una cotizacion
export const estadosCotizacion = ["Sin respuesta", "Aceptada", "Rechazada"] as const;
export type EstadoCotizacion = typeof estadosCotizacion[number];

export type Cliente = {
  id: string;
  nombre: string;
  contacto: string;
  canal: Canal;
};

export type Oportunidad = {
  id: string;
  clienteId: string;
  titulo: string;
  valor: number;
  estado: EstadoOportunidad;
};

export type Cotizacion = {
  id: string;
  oportunidadId: string;
  descripcion: string;
  monto: number;
  estado: EstadoCotizacion;
};

// Una tarea va ligada a un cliente o a una oportunidad (union discriminada por tipo)
export type Relacion =
  | { tipo: "cliente"; id: string }
  | { tipo: "oportunidad"; id: string };

export type Tarea = {
  id: string;
  descripcion: string;
  relacion: Relacion;
  hecha: boolean;
};

export type SalesState = {
  clientes: Cliente[];
  oportunidades: Oportunidad[];
  cotizaciones: Cotizacion[];
  tareas: Tarea[];
};

// Acciones del reducer, cada una con su type y lo que necesita
export type SalesAction =
  | { type: "clienteAgregado"; cliente: Cliente }
  | { type: "clienteEliminado"; id: string }
  | { type: "oportunidadAgregada"; oportunidad: Oportunidad }
  | { type: "oportunidadEstadoCambiado"; id: string; estado: EstadoOportunidad }
  | { type: "oportunidadEliminada"; id: string }
  | { type: "cotizacionAgregada"; cotizacion: Cotizacion }
  | { type: "cotizacionEstadoCambiado"; id: string; estado: EstadoCotizacion }
  | { type: "cotizacionEliminada"; id: string }
  | { type: "tareaAgregada"; tarea: Tarea }
  | { type: "tareaHechaCambiada"; id: string }
  | { type: "tareaEliminada"; id: string };

// Secciones del menu, se cambian con useState (no hay router)
export const secciones = ["Resumen", "Clientes", "Oportunidades", "Cotizaciones", "Tareas"] as const;
export type Seccion = typeof secciones[number];
