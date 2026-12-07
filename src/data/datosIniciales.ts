// Datos de ejemplo para que la app no arranque vacia la primera vez
import { type SalesState } from "../types/salesflow";

export const datosIniciales: SalesState = {
  clientes: [
    { id: "c1", nombre: "Ana Lopez", contacto: "5512-3344", canal: "WhatsApp" },
    { id: "c2", nombre: "Carlos Perez", contacto: "carlos@correo.com", canal: "Correo" },
    { id: "c3", nombre: "Maria Gomez", contacto: "4433-2211", canal: "Telefono" },
  ],
  oportunidades: [
    { id: "o1", clienteId: "c1", titulo: "Uniformes para tienda", valor: 4500, estado: "En negociacion" },
    { id: "o2", clienteId: "c2", titulo: "Mantenimiento de equipo", valor: 2800, estado: "Nueva" },
    { id: "o3", clienteId: "c3", titulo: "Cajas impresas", valor: 1200, estado: "Ganada" },
  ],
  cotizaciones: [
    { id: "q1", oportunidadId: "o1", descripcion: "50 camisas bordadas", monto: 4500, estado: "Sin respuesta" },
    { id: "q2", oportunidadId: "o3", descripcion: "300 cajas medianas", monto: 1200, estado: "Aceptada" },
  ],
  tareas: [
    { id: "t1", descripcion: "Llamar a Ana para confirmar tallas", relacion: { tipo: "oportunidad", id: "o1" }, hecha: false },
    { id: "t2", descripcion: "Enviar catalogo por correo", relacion: { tipo: "cliente", id: "c2" }, hecha: false },
    { id: "t3", descripcion: "Agradecer la compra", relacion: { tipo: "cliente", id: "c3" }, hecha: true },
  ],
};
