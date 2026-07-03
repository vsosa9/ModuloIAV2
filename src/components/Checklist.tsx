interface Props {
  criterios: string[];
  valores: boolean[];
  onToggle: (index: number) => void;
  titulo?: string;
}

/** Checklist de autoevaluación genérico. */
export function Checklist({ criterios, valores, onToggle, titulo }: Props) {
  return (
    <fieldset className="checklist">
      {titulo && <legend className="checklist__legend">{titulo}</legend>}
      <ul className="checklist__lista">
        {criterios.map((c, i) => (
          <li key={i}>
            <label className={'checklist__item' + (valores[i] ? ' checklist__item--on' : '')}>
              <input
                type="checkbox"
                checked={valores[i] ?? false}
                onChange={() => onToggle(i)}
              />
              <span className="checklist__box" aria-hidden="true">
                {valores[i] ? '✓' : ''}
              </span>
              <span className="checklist__texto">{c}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
