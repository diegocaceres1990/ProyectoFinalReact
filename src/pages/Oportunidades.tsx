// Seccion de oportunidades: se crean y se mueven de estado hasta ganada o perdida
import { Etiqueta, type Tono } from "../components/Etiqueta";
import { FormOportunidad } from "../components/FormOportunidad";
import { Lista } from "../components/Lista";
import { Panel } from "../components/Panel";
import { useSales } from "../context/SalesContext";
import { type EstadoOportunidad } from "../types/salesflow";
import { quetzales } from "../utils/formato";

const tonoEstado: Record<EstadoOportunidad, Tono> = {
  Nueva: "azul",
  "En negociacion": "amarillo",
  Ganada: "verde",
  Perdida: "rojo",
};

export function Oportunidades() {
  const { state, dispatch } = useSales();

  // Funcion corta para no repetir el dispatch en cada boton
  const cambiarEstado = (id: string, estado: EstadoOportunidad) =>
    dispatch({ type: "oportunidadEstadoCambiado", id, estado });

  return (
    <div className="columnas columnas-form">
      <Panel titulo={<h2>Nueva oportunidad</h2>}>
        <FormOportunidad />
      </Panel>

      <Panel titulo={<h2>Oportunidades ({state.oportunidades.length})</h2>}>
        <Lista
          items={state.oportunidades}
          getKey={(oportunidad) => oportunidad.id}
          renderItem={(oportunidad) => {
            const cliente = state.clientes.find((item) => item.id === oportunidad.clienteId);
            const cotizaciones = state.cotizaciones.filter((cotizacion) => cotizacion.oportunidadId === oportunidad.id);
            const abierta = oportunidad.estado === "Nueva" || oportunidad.estado === "En negociacion";
            return (
              <div>
                <div className="fila">
                  <span>
                    <strong>{oportunidad.titulo}</strong>
                    <small>{cliente?.nombre ?? "sin cliente"} - {cotizaciones.length} cotizacion(es)</small>
                  </span>
                  <div className="fila-acciones">
                    <span className="monto">{quetzales(oportunidad.valor)}</span>
                    <Etiqueta texto={oportunidad.estado} tono={tonoEstado[oportunidad.estado]} />
                  </div>
                </div>
                {/* Los botones dependen del estado: solo las abiertas se pueden mover */}
                <div className="botones">
                  {oportunidad.estado === "Nueva" && (
                    <button type="button" onClick={() => cambiarEstado(oportunidad.id, "En negociacion")}>Pasar a negociacion</button>
                  )}
                  {abierta && (
                    <>
                      <button type="button" className="boton-ganar" onClick={() => cambiarEstado(oportunidad.id, "Ganada")}>Ganada</button>
                      <button type="button" className="boton-perder" onClick={() => cambiarEstado(oportunidad.id, "Perdida")}>Perdida</button>
                    </>
                  )}
                  <button type="button" className="boton-borrar" onClick={() => dispatch({ type: "oportunidadEliminada", id: oportunidad.id })}>
                    Eliminar
                  </button>
                </div>
              </div>
            );
          }}
          mensajeVacio="Todavia no hay oportunidades."
        />
      </Panel>
    </div>
  );
}
