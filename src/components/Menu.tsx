// Menu lateral para cambiar de seccion (la seccion actual vive en App con useState)
import { secciones, type Seccion } from "../types/salesflow";

type MenuProps = {
  seccionActual: Seccion;
  onCambiar: (seccion: Seccion) => void;
};

export function Menu({ seccionActual, onCambiar }: MenuProps) {
  return (
    <nav className="menu">
      {secciones.map((seccion) => (
        <button
          key={seccion}
          type="button"
          className={seccion === seccionActual ? "menu-boton activo" : "menu-boton"}
          onClick={() => onCambiar(seccion)}
        >
          {seccion}
        </button>
      ))}
    </nav>
  );
}
