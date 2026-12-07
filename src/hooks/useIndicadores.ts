// Indicadores del equipo comercial. Son estado derivado: se calculan, no se guardan aparte
import { useSales } from "../context/SalesContext";

export function useIndicadores() {
  const { state } = useSales();

  // Abiertas = las que todavia no se ganan ni se pierden
  const abiertas = state.oportunidades.filter(
    (oportunidad) => oportunidad.estado === "Nueva" || oportunidad.estado === "En negociacion"
  );
  const ganadas = state.oportunidades.filter((oportunidad) => oportunidad.estado === "Ganada");

  // Sumo los valores con reduce
  const valorAbierto = abiertas.reduce((total, oportunidad) => total + oportunidad.valor, 0);
  const valorGanado = ganadas.reduce((total, oportunidad) => total + oportunidad.valor, 0);

  const tareasPendientes = state.tareas.filter((tarea) => !tarea.hecha);

  return {
    oportunidadesAbiertas: abiertas.length,
    valorAbierto,
    valorGanado,
    tareasPendientes: tareasPendientes.length,
  };
}
