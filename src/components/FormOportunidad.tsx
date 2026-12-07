// Formulario para abrir una oportunidad de negocio con un cliente
import { useState, type FormEvent } from "react";
import { useSales } from "../context/SalesContext";
import { oportunidadSchema } from "../schemas/formularios";

export function FormOportunidad() {
  const { state, dispatch } = useSales();
  const [clienteId, setClienteId] = useState("");
  const [titulo, setTitulo] = useState("");
  const [valor, setValor] = useState("");
  const [error, setError] = useState("");

  // El input da texto, por eso convierto el valor con Number antes de validar
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resultado = oportunidadSchema.safeParse({ clienteId, titulo: titulo.trim(), valor: Number(valor) });
    if (!resultado.success) {
      setError("Elige un cliente, escribe un titulo y un valor mayor a 0.");
      return;
    }
    // Toda oportunidad nueva empieza en estado Nueva
    dispatch({
      type: "oportunidadAgregada",
      oportunidad: { id: crypto.randomUUID(), ...resultado.data, estado: "Nueva" },
    });
    setTitulo("");
    setValor("");
    setError("");
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>
        Cliente
        <select value={clienteId} onChange={(event) => setClienteId(event.currentTarget.value)}>
          <option value="">Elige un cliente</option>
          {state.clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id}>{cliente.nombre}</option>
          ))}
        </select>
      </label>
      <label>
        Que se quiere vender
        <input value={titulo} onChange={(event) => setTitulo(event.currentTarget.value)} placeholder="Ej. Rotulos para local" />
      </label>
      <label>
        Valor estimado (Q)
        <input type="number" min="0" value={valor} onChange={(event) => setValor(event.currentTarget.value)} placeholder="0.00" />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" className="boton-principal">Agregar oportunidad</button>
    </form>
  );
}
