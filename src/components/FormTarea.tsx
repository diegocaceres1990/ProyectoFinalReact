// Formulario para crear una tarea de seguimiento ligada a un cliente o a una oportunidad
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useSales } from "../context/SalesContext";
import { tareaSchema } from "../schemas/formularios";

const tiposRelacion = ["cliente", "oportunidad"] as const;
type TipoRelacion = typeof tiposRelacion[number];

export function FormTarea() {
  const { state, dispatch } = useSales();
  const [descripcion, setDescripcion] = useState("");
  const [tipo, setTipo] = useState<TipoRelacion>("cliente");
  const [relacionId, setRelacionId] = useState("");
  const [error, setError] = useState("");

  // Al cambiar de tipo limpio lo elegido porque la lista de opciones cambia
  const handleTipo = (event: ChangeEvent<HTMLSelectElement>) => {
    const valor = event.currentTarget.value;
    setTipo(tiposRelacion.find((opcion) => opcion === valor) ?? "cliente");
    setRelacionId("");
  };

  // Opciones del segundo select segun el tipo elegido
  const opciones =
    tipo === "cliente"
      ? state.clientes.map((cliente) => ({ id: cliente.id, texto: cliente.nombre }))
      : state.oportunidades.map((oportunidad) => ({ id: oportunidad.id, texto: oportunidad.titulo }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resultado = tareaSchema.safeParse({ descripcion: descripcion.trim(), relacionId });
    if (!resultado.success) {
      setError("Escribe la tarea y elige con quien va.");
      return;
    }
    // Las tareas nuevas siempre empiezan pendientes
    dispatch({
      type: "tareaAgregada",
      tarea: {
        id: crypto.randomUUID(),
        descripcion: resultado.data.descripcion,
        relacion: { tipo, id: resultado.data.relacionId },
        hecha: false,
      },
    });
    setDescripcion("");
    setError("");
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>
        Tarea
        <input value={descripcion} onChange={(event) => setDescripcion(event.currentTarget.value)} placeholder="Ej. Llamar el viernes" />
      </label>
      <label>
        Va ligada a
        <select value={tipo} onChange={handleTipo}>
          <option value="cliente">Un cliente</option>
          <option value="oportunidad">Una oportunidad</option>
        </select>
      </label>
      <label>
        {tipo === "cliente" ? "Cliente" : "Oportunidad"}
        <select value={relacionId} onChange={(event) => setRelacionId(event.currentTarget.value)}>
          <option value="">Elige uno</option>
          {opciones.map((opcion) => (
            <option key={opcion.id} value={opcion.id}>{opcion.texto}</option>
          ))}
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" className="boton-principal">Agregar tarea</button>
    </form>
  );
}
