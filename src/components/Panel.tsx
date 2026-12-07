// Panel por composicion: el que lo usa decide que va en el titulo, el cuerpo y el pie
type PanelProps = {
  titulo: React.ReactNode;
  children: React.ReactNode;
  pie?: React.ReactNode;
};

export function Panel({ titulo, children, pie }: PanelProps) {
  return (
    <section className="panel">
      <header className="panel-titulo">{titulo}</header>
      <div className="panel-cuerpo">{children}</div>
      {pie && <footer className="panel-pie">{pie}</footer>}
    </section>
  );
}
