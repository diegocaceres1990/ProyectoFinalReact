// Formulario para registrar un cliente potencial con su canal de origen
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useSales } from "../context/SalesContext";
import { clienteSchema } from "../schemas/formularios";
import { canales, type Canal } from "../types/salesflow";

export function FormCliente() {
  const { dispatch } = useSales();
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");
  const [canal, setCanal] = useState<Canal>("Telefono");
  const [error, setError] = useState("");

  // El select da un string; busco en la lista para quedarme con un Canal valido
  const handleCanal = (event: ChangeEvent<HTMLSelectElement>) => {
    const valor = event.currentTarget.value;
    setCanal(canales.find((opcion) => opcion === valor) ?? "Telefono");
  };

  // Valido con Zod; si pasa, mando la accion al reducer y limpio el formulario
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resultado = clienteSchema.safeParse({ nombre: nombre.trim(), contacto: contacto.trim() });
    if (!resultado.success) {
      setError("Escribe el nombre y un telefono o correo.");
      return;
    }
    dispatch({ type: "clienteAgregado", cliente: { id: crypto.randomUUID(), ...resultado.data, canal } });
    setNombre("");
    setContacto("");
    setError("");
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label>
        Nombre
        <input value={nombre} onChange={(event) => setNombre(event.currentTarget.value)} placeholder="Ej. Luis Ramirez" />
      </label>
      <label>
        Telefono o correo
        <input value={contacto} onChange={(event) => setContacto(event.currentTarget.value)} placeholder="Ej. 5555-1234" />
      </label>
      <label>
        Canal de origen
        <select value={canal} onChange={handleCanal}>
          {canales.map((opcion) => (
            <option key={opcion} value={opcion}>{opcion}</option>
          ))}
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" className="boton-principal">Agregar cliente</button>
    </form>
  );
}
