// Schemas de Zod para validar lo que se escribe en los formularios antes de guardarlo
import { z } from "zod";

// Cliente: nombre y un dato de contacto (telefono o correo), los dos obligatorios
export const clienteSchema = z.object({
  nombre: z.string().min(1),
  contacto: z.string().min(1),
});

// Oportunidad: necesita un cliente, un titulo y un valor mayor a cero
export const oportunidadSchema = z.object({
  clienteId: z.string().min(1),
  titulo: z.string().min(1),
  valor: z.number().positive(),
});

// Cotizacion: ligada a una oportunidad, con descripcion y monto mayor a cero
export const cotizacionSchema = z.object({
  oportunidadId: z.string().min(1),
  descripcion: z.string().min(1),
  monto: z.number().positive(),
});

// Tarea: descripcion y el id del cliente u oportunidad elegido
export const tareaSchema = z.object({
  descripcion: z.string().min(1),
  relacionId: z.string().min(1),
});
