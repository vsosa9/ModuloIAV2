import type { Actividad } from '../types';
import { DIMENSIONES } from '../data/actividades';
import { PlataformaLogos } from './PlataformaLogos';

interface Props {
  actividad: Actividad;
  completa: boolean;
  onClick: () => void;
}

/** Tarjeta de actividad genérica (sirve para cualquier ruta). */
export function TarjetaActividad({ actividad, completa, onClick }: Props) {
  const dim = DIMENSIONES[actividad.dimension];
  return (
    <button
      className={'tarjeta' + (completa ? ' tarjeta--completa' : '')}
      style={{ ['--acento' as string]: dim.color }}
      onClick={onClick}
      aria-label={`Actividad ${actividad.titulo}${completa ? ', completada' : ''}`}
    >
      <div className="tarjeta__top">
        <span className="tarjeta__emoji" aria-hidden="true">
          {actividad.emoji}
        </span>
        {completa && (
          <span className="tarjeta__check" aria-hidden="true">
            ✓
          </span>
        )}
      </div>
      <span className="tarjeta__dim" style={{ color: dim.color }}>
        {dim.label}
      </span>
      <h3 className="tarjeta__titulo">{actividad.titulo}</h3>
      <div className="tarjeta__pie">
        <PlataformaLogos claves={actividad.plataformas} size={30} />
        <span className="tarjeta__tiempo">⏱ {actividad.tiempoEstimado}</span>
      </div>
    </button>
  );
}
