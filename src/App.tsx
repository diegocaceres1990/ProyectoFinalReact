// Pantalla principal: menu lateral y la seccion elegida
import { useState } from "react";
import "./App.css";
import { Menu } from "./components/Menu";
import { Clientes } from "./pages/Clientes";
import { Cotizaciones } from "./pages/Cotizaciones";
import { Oportunidades } from "./pages/Oportunidades";
import { Resumen } from "./pages/Resumen";
import { Tareas } from "./pages/Tareas";
import { type Seccion } from "./types/salesflow";

// Texto corto que sale debajo del titulo de cada seccion
const descripciones: Record<Seccion, string> = {
  Resumen: "Como va el proceso comercial hoy.",
  Clientes: "Personas que pidieron informacion y por donde llegaron.",
  Oportunidades: "Negocios abiertos hasta que se ganan o se pierden.",
  Cotizaciones: "Precios enviados y si el cliente ya respondio.",
  Tareas: "Seguimientos pendientes del equipo.",
};

// Elige que pagina mostrar; como no vimos router lo hago con un switch
function mostrarSeccion(seccion: Seccion) {
  switch (seccion) {
    case "Resumen":
      return <Resumen />;
    case "Clientes":
      return <Clientes />;
    case "Oportunidades":
      return <Oportunidades />;
    case "Cotizaciones":
      return <Cotizaciones />;
    case "Tareas":
      return <Tareas />;
  }
}

function App() {
  // La seccion actual es estado local de la interfaz
  const [seccion, setSeccion] = useState<Seccion>("Resumen");

  return (
    <div className="app">
      <aside className="lateral">
        <div className="marca">
          <span className="marca-logo">SF</span>
          <span className="marca-nombre">SalesFlow</span>
        </div>
        <Menu seccionActual={seccion} onCambiar={setSeccion} />
      </aside>

      <main className="contenido">
        <header className="encabezado">
          <h1>{seccion}</h1>
          <p>{descripciones[seccion]}</p>
        </header>
        {mostrarSeccion(seccion)}
      </main>
    </div>
  );
}

export default App;
