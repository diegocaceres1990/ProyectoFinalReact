// Seccion de inicio: indicadores y lo que el equipo tiene pendiente
import { Indicador } from "../components/Indicador";
import { Lista } from "../components/Lista";
import { Panel } from "../components/Panel";
import { TareaItem } from "../components/TareaItem";
import { useSales } from "../context/SalesContext";
import { useIndicadores } from "../hooks/useIndicadores";
import { quetzales } from "../utils/formato";

export function Resumen() {
  const { state } = useSales();
  const indicadores = useIndicadores();

  const pendientes = state.tareas.filter((tarea) => !tarea.hecha);
  const sinRespuesta = state.cotizaciones.filter((cotizacion) => cotizacion.estado === "Sin respuesta");

  return (
    <>
      <div className="indicadores">
        <Indicador titulo="Oportunidades abiertas" valor={indicadores.oportunidadesAbiertas} nota="Nuevas o en negociacion" variante="destacado" />
        <Indicador titulo="Valor en negociacion" valor={quetzales(indicadores.valorAbierto)} nota="Suma de las abiertas" />
        <Indicador titulo="Valor ganado" valor={quetzales(indicadores.valorGanado)} nota="Suma de las ganadas" />
        <Indicador titulo="Tareas pendientes" valor={indicadores.tareasPendientes} nota="Seguimientos por hacer" />
      </div>

      <div className="columnas">
        <Panel titulo={<h2>Tareas pendientes</h2>}>
          <Lista
            items={pendientes}
            getKey={(tarea) => tarea.id}
            renderItem={(tarea) => <TareaItem tarea={tarea} />}
            mensajeVacio="No hay tareas pendientes."
          />
        </Panel>

        <Panel titulo={<h2>Cotizaciones sin respuesta</h2>}>
          <Lista
            items={sinRespuesta}
            getKey={(cotizacion) => cotizacion.id}
            renderItem={(cotizacion) => (
              <div className="fila">
                <span>
                  <strong>{cotizacion.descripcion}</strong>
                  <small>{state.oportunidades.find((oportunidad) => oportunidad.id === cotizacion.oportunidadId)?.titulo}</small>
                </span>
                <span className="monto">{quetzales(cotizacion.monto)}</span>
              </div>
            )}
            mensajeVacio="Todas las cotizaciones tienen respuesta."
          />
        </Panel>
      </div>
    </>
  );
}
