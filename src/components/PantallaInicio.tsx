import type { Actividad, Ruta } from '../types';
import { RUTAS, actividadesDeRuta, rutaInfo } from '../data/actividades';
import { useProgreso } from '../context/ProgresoContext';
import { SelectorRuta } from './SelectorRuta';
import { BarraProgreso } from './BarraProgreso';
import { TarjetaActividad } from './TarjetaActividad';

interface Props {
  ruta: Ruta;
  onCambiarRuta: (ruta: Ruta) => void;
  onAbrir: (actividad: Actividad) => void;
}

/** Pantalla de inicio: selector de ruta + barra de progreso + tarjetas. */
export function PantallaInicio({ ruta, onCambiarRuta, onAbrir }: Props) {
  const { estaCompleta } = useProgreso();
  const info = rutaInfo(ruta);
  const lista = actividadesDeRuta(ruta);
  const completadas = lista.filter(estaCompleta).length;

  return (
    <div className="inicio">
      <header className="hero">
        <p className="hero__kicker">Crack The Code · Módulo de IA</p>
        <h1 className="hero__titulo">Elige tu ruta y empieza a explorar</h1>
        <p className="hero__sub">
          Cada actividad se hace sola, en clase o por tu cuenta, y te deja un mini-producto
          que puedes seguir usando.
        </p>
      </header>

      <SelectorRuta rutas={RUTAS} activa={ruta} onSelect={onCambiarRuta} />

      {lista.length > 0 ? (
        <>
          <p className="inicio__desc">{info.descripcion}</p>
          <BarraProgreso completadas={completadas} total={lista.length} etiqueta={info.nombre} />
          <div className="tarjetas">
            {lista.map((act) => (
              <TarjetaActividad
                key={act.id}
                actividad={act}
                completa={estaCompleta(act)}
                onClick={() => onAbrir(act)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="proximamente">
          <span className="proximamente__emoji" aria-hidden="true">
            {info.emoji}
          </span>
          <h2 className="proximamente__titulo">Ruta {info.nombre} · Próximamente</h2>
          <p className="proximamente__texto">
            Esta ruta estará disponible en una próxima fase del módulo. Mientras tanto,
            completa la ruta Explorador.
          </p>
          <button className="btn-descargar" onClick={() => onCambiarRuta('explorador')}>
            Ir a Explorador
          </button>
        </div>
      )}
    </div>
  );
}
