// Etiqueta de color para mostrar estados y canales
export type Tono = "azul" | "verde" | "rojo" | "amarillo" | "gris";

type EtiquetaProps = {
  texto: string;
  tono?: Tono;
};

// El tono solo cambia la clase de CSS; por defecto es gris
export function Etiqueta({ texto, tono = "gris" }: EtiquetaProps) {
  return <span className={`etiqueta etiqueta-${tono}`}>{texto}</span>;
}
