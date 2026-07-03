import { PLATAFORMAS } from '../data/actividades';

interface Props {
  claves: string[];
  /** Tamaño del logo en px. */
  size?: number;
  /** Muestra el nombre junto al logo. */
  conNombre?: boolean;
  /** Renderiza cada plataforma como botón-enlace "Ir a {nombre}". */
  enlace?: boolean;
}

/** Fila de logos de plataformas, genérica y reutilizable. */
export function PlataformaLogos({ claves, size = 30, conNombre = false, enlace = false }: Props) {
  return (
    <div className="logos">
      {claves.map((clave) => {
        const p = PLATAFORMAS[clave];
        if (!p) return null;

        if (enlace) {
          return (
            <a
              key={clave}
              className="ir-plataforma"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={p.logo} alt="" width={size} height={size} className="logo__img" />
              <span className="ir-plataforma__texto">Ir a {p.nombre}</span>
              <span className="ir-plataforma__flecha" aria-hidden="true">
                ↗
              </span>
            </a>
          );
        }

        return (
          <span key={clave} className={'logo' + (conNombre ? ' logo--nombre' : '')}>
            <img src={p.logo} alt={p.nombre} width={size} height={size} className="logo__img" />
            {conNombre && <span className="logo__nombre">{p.nombre}</span>}
          </span>
        );
      })}
    </div>
  );
}
