// Seccion de tareas de seguimiento: primero las pendientes y abajo las hechas
import { FormTarea } from "../components/FormTarea";
import { Lista } from "../components/Lista";
import { Panel } from "../components/Panel";
import { TareaItem } from "../components/TareaItem";
import { useSales } from "../context/SalesContext";

export function Tareas() {
  const { state } = useSales();

  const pendientes = state.tareas.filter((tarea) => !tarea.hecha);
  const hechas = state.tareas.filter((tarea) => tarea.hecha);

  return (
    <div className="columnas columnas-form">
      <Panel titulo={<h2>Nueva tarea</h2>}>
        <FormTarea />
      </Panel>

      <div className="pila">
        <Panel titulo={<h2>Pendientes ({pendientes.length})</h2>}>
          <Lista items={pendientes} getKey={(tarea) => tarea.id} renderItem={(tarea) => <TareaItem tarea={tarea} />} mensajeVacio="No hay tareas pendientes." />
        </Panel>
        <Panel titulo={<h2>Hechas ({hechas.length})</h2>}>
          <Lista items={hechas} getKey={(tarea) => tarea.id} renderItem={(tarea) => <TareaItem tarea={tarea} />} mensajeVacio="Todavia no hay tareas hechas." />
        </Panel>
      </div>
    </div>
  );
}
