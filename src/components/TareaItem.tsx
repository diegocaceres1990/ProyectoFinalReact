// Una tarea en la lista: dice con quien va, y deja marcarla hecha o borrarla
import { useSales } from "../context/SalesContext";
import { type Tarea } from "../types/salesflow";
import { Etiqueta } from "./Etiqueta";

type TareaItemProps = {
  tarea: Tarea;
};

export function TareaItem({ tarea }: TareaItemProps) {
  const { state, dispatch } = useSales();

  // Segun el tipo de relacion busco el nombre del cliente o el titulo de la oportunidad
  const ligadaA =
    tarea.relacion.tipo === "cliente"
      ? state.clientes.find((cliente) => cliente.id === tarea.relacion.id)?.nombre
      : state.oportunidades.find((oportunidad) => oportunidad.id === tarea.relacion.id)?.titulo;

  return (
    <div className={tarea.hecha ? "fila tarea-hecha" : "fila"}>
      <label className="check">
        <input
          type="checkbox"
          checked={tarea.hecha}
          onChange={() => dispatch({ type: "tareaHechaCambiada", id: tarea.id })}
        />
        <span>
          <strong>{tarea.descripcion}</strong>
          <small>
            {tarea.relacion.tipo === "cliente" ? "Cliente" : "Oportunidad"}: {ligadaA ?? "sin datos"}
          </small>
        </span>
      </label>
      <div className="fila-acciones">
        <Etiqueta texto={tarea.hecha ? "Hecha" : "Pendiente"} tono={tarea.hecha ? "verde" : "amarillo"} />
        <button type="button" className="boton-borrar" onClick={() => dispatch({ type: "tareaEliminada", id: tarea.id })}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
