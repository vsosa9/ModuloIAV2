import { useState } from 'react';
import type { Actividad, Ruta } from './types';
import { ProgresoProvider } from './context/ProgresoContext';
import { PantallaInicio } from './components/PantallaInicio';
import { VistaActividad } from './components/VistaActividad';

export default function App() {
  const [ruta, setRuta] = useState<Ruta>('explorador');
  const [actividadActiva, setActividadActiva] = useState<Actividad | null>(null);

  return (
    <ProgresoProvider>
      <div className="app">
        {actividadActiva ? (
          <VistaActividad
            actividad={actividadActiva}
            onVolver={() => setActividadActiva(null)}
          />
        ) : (
          <PantallaInicio
            ruta={ruta}
            onCambiarRuta={setRuta}
            onAbrir={setActividadActiva}
          />
        )}
        <footer className="footer">
          Crack The Code · Módulo de IA — Fase 1 · Ruta Explorador
        </footer>
      </div>
    </ProgresoProvider>
  );
}
