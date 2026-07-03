import type { Actividad } from '../types';
import { DIMENSIONES } from '../data/actividades';
import { useProgreso } from '../context/ProgresoContext';
import { Checklist } from './Checklist';
import { PlanB } from './PlanB';
import { PlataformaLogos } from './PlataformaLogos';

interface Props {
  actividad: Actividad;
  onVolver: () => void;
}

/** Vista de detalle de una actividad. Genérica: funciona con cualquier ruta. */
export function VistaActividad({ actividad, onVolver }: Props) {
  const { obtener, togglePaso, toggleChecklist, setReflexion, estaCompleta } = useProgreso();
  const prog = obtener(actividad);
  const dim = DIMENSIONES[actividad.dimension];
  const completa = estaCompleta(actividad);

  return (
    <article className="vista" style={{ ['--acento' as string]: dim.color }}>
      <button className="volver" onClick={onVolver}>
        ← Volver
      </button>

      <header className="vista__header">
        <span className="vista__emoji" aria-hidden="true">
          {actividad.emoji}
        </span>
        <div className="vista__titulo-col">
          <span className="vista__dim" style={{ color: dim.color }}>
            {dim.label} · {actividad.tiempoEstimado}
          </span>
          <h1 className="vista__titulo">{actividad.titulo}</h1>
        </div>
        {completa && <span className="vista__badge-completa">Completada ✓</span>}
      </header>

      <div className="vista__plataformas">
        <PlataformaLogos claves={actividad.plataformas} size={30} enlace />
      </div>

      <p className="vista__meta-obj">
        <span className="vista__meta-etq">🎯 Meta</span>
        {actividad.objetivo}
      </p>

      <blockquote className="detonante">
        <span className="detonante__marca" aria-hidden="true">
          💡
        </span>
        <span>{actividad.detonante}</span>
      </blockquote>

      <div className="ejemplo">
        <div className="ejemplo__cab">
          <span className="ejemplo__icono" aria-hidden="true">✦</span>
          {actividad.ejemploPrompt.titulo}
        </div>
        <p className="ejemplo__texto">{actividad.ejemploPrompt.texto}</p>
      </div>

      <section className="bloque">
        <h2 className="bloque__titulo">Pasos</h2>
        <div className="pasos">
          {actividad.pasos.map((paso, i) => (
            <label key={i} className={'paso' + (prog.pasos[i] ? ' paso--on' : '')}>
              <input
                type="checkbox"
                checked={prog.pasos[i] ?? false}
                onChange={() => togglePaso(actividad, i)}
              />
              <span className="paso__num" aria-hidden="true">
                {prog.pasos[i] ? '✓' : i + 1}
              </span>
              <span className="paso__cuerpo">
                <span className="paso__texto">{paso}</span>
                {actividad.imagenesPasos?.[i] && (
                  <img
                    className="paso__img"
                    src={actividad.imagenesPasos[i]}
                    alt={`Ejemplo referencial del paso ${i + 1}`}
                  />
                )}
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="bloque">
        <h2 className="bloque__titulo">Mi mini-producto</h2>
        <p className="bloque__ayuda">{actividad.miniProducto}</p>
        <textarea
          className="reflexion"
          value={prog.reflexion}
          onChange={(e) => setReflexion(actividad, e.target.value)}
          placeholder="Escribe aquí tu reflexión, respuestas, enlaces o notas…"
          rows={5}
        />
      </section>

      <section className="bloque">
        <h2 className="bloque__titulo">Autoevaluación</h2>
        <Checklist
          criterios={actividad.checklist}
          valores={prog.checklist}
          onToggle={(i) => toggleChecklist(actividad, i)}
        />
      </section>

      <PlanB contenido={actividad.planB} />
    </article>
  );
}
