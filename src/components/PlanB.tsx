import { useState } from 'react';

interface Props {
  contenido: string;
}

/** Sección colapsable "Plan B sin internet". */
export function PlanB({ contenido }: Props) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className={'planb' + (abierto ? ' planb--abierto' : '')}>
      <button
        className="planb__cab"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
      >
        <span className="planb__icono" aria-hidden="true">
          📴
        </span>
        <span className="planb__titulo">Plan B sin internet</span>
        <span className="planb__flecha" aria-hidden="true">
          {abierto ? '▾' : '▸'}
        </span>
      </button>
      {abierto && <p className="planb__cuerpo">{contenido}</p>}
    </div>
  );
}
