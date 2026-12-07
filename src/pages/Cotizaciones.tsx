// Seccion de cotizaciones: se registran y se anota si el cliente las acepto o rechazo
import { Etiqueta, type Tono } from "../components/Etiqueta";
import { FormCotizacion } from "../components/FormCotizacion";
import { Lista } from "../components/Lista";
import { Panel } from "../components/Panel";
import { useSales } from "../context/SalesContext";
import { type EstadoCotizacion } from "../types/salesflow";
import { quetzales } from "../utils/formato";

const tonoEstado: Record<EstadoCotizacion, Tono> = {
  "Sin respuesta": "amarillo",
  Aceptada: "verde",
  Rechazada: "rojo",
};

export function Cotizaciones() {
  const { state, dispatch } = useSales();

  const responder = (id: string, estado: EstadoCotizacion) =>
    dispatch({ type: "cotizacionEstadoCambiado", id, estado });

  return (
    <div className="columnas columnas-form">
      <Panel titulo={<h2>Nueva cotizacion</h2>}>
        <FormCotizacion />
      </Panel>

      <Panel titulo={<h2>Cotizaciones ({state.cotizaciones.length})</h2>}>
        <Lista
          items={state.cotizaciones}
          getKey={(cotizacion) => cotizacion.id}
          renderItem={(cotizacion) => {
            const oportunidad = state.oportunidades.find((item) => item.id === cotizacion.oportunidadId);
            return (
              <div>
                <div className="fila">
                  <span>
                    <strong>{cotizacion.descripcion}</strong>
                    <small>{oportunidad?.titulo ?? "sin oportunidad"}</small>
                  </span>
                  <div className="fila-acciones">
                    <span className="monto">{quetzales(cotizacion.monto)}</span>
                    <Etiqueta texto={cotizacion.estado} tono={tonoEstado[cotizacion.estado]} />
                  </div>
                </div>
                <div className="botones">
                  {/* Solo se responde mientras sigue sin respuesta */}
                  {cotizacion.estado === "Sin respuesta" && (
                    <>
                      <button type="button" className="boton-ganar" onClick={() => responder(cotizacion.id, "Aceptada")}>Aceptada</button>
                      <button type="button" className="boton-perder" onClick={() => responder(cotizacion.id, "Rechazada")}>Rechazada</button>
                    </>
                  )}
                  <button type="button" className="boton-borrar" onClick={() => dispatch({ type: "cotizacionEliminada", id: cotizacion.id })}>
                    Eliminar
                  </button>
                </div>
              </div>
            );
          }}
          mensajeVacio="Todavia no hay cotizaciones."
        />
      </Panel>
    </div>
  );
}
