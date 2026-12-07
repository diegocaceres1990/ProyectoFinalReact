// Seccion de clientes potenciales: formulario a la izquierda y lista a la derecha
import { Etiqueta, type Tono } from "../components/Etiqueta";
import { FormCliente } from "../components/FormCliente";
import { Lista } from "../components/Lista";
import { Panel } from "../components/Panel";
import { useSales } from "../context/SalesContext";
import { type Canal } from "../types/salesflow";

// Un color para cada canal; con Record TypeScript me obliga a poner todos
const tonoCanal: Record<Canal, Tono> = {
  Telefono: "azul",
  "Redes sociales": "rojo",
  Correo: "amarillo",
  WhatsApp: "verde",
};

export function Clientes() {
  const { state, dispatch } = useSales();

  return (
    <div className="columnas columnas-form">
      <Panel titulo={<h2>Nuevo cliente</h2>}>
        <FormCliente />
      </Panel>

      <Panel titulo={<h2>Clientes ({state.clientes.length})</h2>} pie={<p>Al eliminar un cliente tambien se borran sus oportunidades, cotizaciones y tareas.</p>}>
        <Lista
          items={state.clientes}
          getKey={(cliente) => cliente.id}
          renderItem={(cliente) => {
            const oportunidades = state.oportunidades.filter((oportunidad) => oportunidad.clienteId === cliente.id);
            return (
              <div className="fila">
                <span>
                  <strong>{cliente.nombre}</strong>
                  <small>{cliente.contacto} - {oportunidades.length} oportunidad(es)</small>
                </span>
                <div className="fila-acciones">
                  <Etiqueta texto={cliente.canal} tono={tonoCanal[cliente.canal]} />
                  <button type="button" className="boton-borrar" onClick={() => dispatch({ type: "clienteEliminado", id: cliente.id })}>
                    Eliminar
                  </button>
                </div>
              </div>
            );
          }}
          mensajeVacio="Todavia no hay clientes."
        />
      </Panel>
    </div>
  );
}
