// Formulario para enviar una cotizacion de una oportunidad abierta
import { useState, type FormEvent } from "react";
import { useSales } from "../context/SalesContext";
import { cotizacionSchema } from "../schemas/formularios";

export function FormCotizacion() {
  const { state, dispatch } = useSales();
  const [oportunidadId, setOportunidadId] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");
  const [error, setError] = useState("");

  // Solo se cotiza lo que sigue abierto
  const abiertas = state.oportunidades.filter(
    (oportunidad) => oportunidad.estado === "Nueva" || oportunidad.estado === "En negociacion"
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resultado = cotizacionSchema.safeParse({ oportunidadId, descripcion: descripcion.trim(), monto: Number(monto) });
    if (!resultado.success) {
      setError("Elige una oportunidad, escribe que incluye y un monto mayor a 0.");
      return;
    }
    // Arranca sin respuesta hasta que el cliente conteste
    dispatch({
      type: "cotizacionAgregada",
      cotizacion: { id: crypto.randomUUID(), ...resultado.data, estado: "Sin respuesta" },
    });
    setDescripcion("");
    setMonto("");
    setError("");
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>
        Oportunidad
        <select value={oportunidadId} onChange={(event) => setOportunidadId(event.currentTarget.value)}>
          <option value="">Elige una oportunidad</option>
          {abiertas.map((oportunidad) => (
            <option key={oportunidad.id} value={oportunidad.id}>{oportunidad.titulo}</option>
          ))}
        </select>
      </label>
      <label>
        Que incluye
        <input value={descripcion} onChange={(event) => setDescripcion(event.currentTarget.value)} placeholder="Ej. 20 rotulos de 1 metro" />
      </label>
      <label>
        Monto (Q)
        <input type="number" min="0" value={monto} onChange={(event) => setMonto(event.currentTarget.value)} placeholder="0.00" />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" className="boton-principal">Agregar cotizacion</button>
    </form>
  );
}
