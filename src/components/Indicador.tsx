// Tarjeta de un indicador del resumen (titulo, numero grande y una nota)
type IndicadorProps = {
  titulo: string;
  valor: string | number;
  nota: string;
  variante?: "normal" | "destacado";
};

export function Indicador({ titulo, valor, nota, variante = "normal" }: IndicadorProps) {
  return (
    <article className={`indicador ${variante === "destacado" ? "indicador-destacado" : ""}`}>
      <p className="indicador-titulo">{titulo}</p>
      <p className="indicador-valor">{valor}</p>
      <p className="indicador-nota">{nota}</p>
    </article>
  );
}
