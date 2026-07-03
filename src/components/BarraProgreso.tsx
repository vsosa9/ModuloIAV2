interface Props {
  completadas: number;
  total: number;
  /** Etiqueta de la ruta (p. ej. "Explorador"). */
  etiqueta: string;
}

/** Barra de progreso global reutilizable por ruta. */
export function BarraProgreso({ completadas, total, etiqueta }: Props) {
  const pct = total > 0 ? Math.round((completadas / total) * 100) : 0;
  return (
    <div className="barra-progreso" aria-label={`Progreso de la ruta ${etiqueta}`}>
      <div className="barra-progreso__cab">
        <span className="barra-progreso__titulo">Tu progreso · {etiqueta}</span>
        <span className="barra-progreso__cifra">
          {completadas}/{total} completadas
        </span>
      </div>
      <div
        className="barra-progreso__pista"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="barra-progreso__relleno" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
