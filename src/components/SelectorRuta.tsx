import type { RutaInfo, Ruta } from '../types';

interface Props {
  rutas: RutaInfo[];
  activa: Ruta;
  onSelect: (ruta: Ruta) => void;
}

/** Selector de ruta en forma de pills. Rutas no disponibles se muestran deshabilitadas. */
export function SelectorRuta({ rutas, activa, onSelect }: Props) {
  return (
    <div className="selector-ruta" role="tablist" aria-label="Rutas del módulo">
      {rutas.map((r) => {
        const seleccionada = r.id === activa;
        return (
          <button
            key={r.id}
            role="tab"
            aria-selected={seleccionada}
            aria-disabled={!r.disponible}
            disabled={!r.disponible}
            className={
              'pill' +
              (seleccionada ? ' pill--activa' : '') +
              (!r.disponible ? ' pill--proximamente' : '')
            }
            onClick={() => r.disponible && onSelect(r.id)}
            title={r.disponible ? r.descripcion : 'Próximamente'}
          >
            <span className="pill__emoji" aria-hidden="true">
              {r.emoji}
            </span>
            <span className="pill__nombre">{r.nombre}</span>
            {!r.disponible && <span className="pill__badge">Próximamente</span>}
          </button>
        );
      })}
    </div>
  );
}
