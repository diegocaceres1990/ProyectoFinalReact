// Lista generica: sirve igual para clientes, oportunidades, cotizaciones o tareas
type ListaProps<T> = {
  items: T[];
  getKey: (item: T) => React.Key;
  renderItem: (item: T) => React.ReactNode;
  mensajeVacio: string;
};

export function Lista<T>({ items, getKey, renderItem, mensajeVacio }: ListaProps<T>) {
  if (items.length === 0) {
    return <p className="vacio">{mensajeVacio}</p>;
  }

  return (
    <ul className="lista">
      {items.map((item) => (
        <li key={getKey(item)} className="lista-item">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
