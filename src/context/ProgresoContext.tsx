import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Actividad } from '../types';

export interface ProgresoActividad {
  /** Estado de cada paso (mismo largo que actividad.pasos). */
  pasos: boolean[];
  /** Texto libre del mini-producto / reflexión del estudiante. */
  reflexion: string;
  /** Estado de cada criterio de autoevaluación (mismo largo que actividad.checklist). */
  checklist: boolean[];
}

interface ProgresoContextValue {
  obtener: (act: Actividad) => ProgresoActividad;
  togglePaso: (act: Actividad, index: number) => void;
  toggleChecklist: (act: Actividad, index: number) => void;
  setReflexion: (act: Actividad, texto: string) => void;
  /** Una actividad se considera completa cuando marcó los criterios del checklist. */
  estaCompleta: (act: Actividad) => boolean;
}

const ProgresoContext = createContext<ProgresoContextValue | null>(null);

function estadoInicial(act: Actividad): ProgresoActividad {
  return {
    pasos: act.pasos.map(() => false),
    reflexion: '',
    checklist: act.checklist.map(() => false),
  };
}

/**
 * Provee el progreso de todas las actividades durante la sesión (estado React).
 * Es genérico: no conoce ninguna ruta; funciona con cualquier Actividad.
 */
export function ProgresoProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Record<string, ProgresoActividad>>({});

  const obtener = useCallback(
    (act: Actividad): ProgresoActividad => estado[act.id] ?? estadoInicial(act),
    [estado],
  );

  const mutar = useCallback(
    (act: Actividad, fn: (prev: ProgresoActividad) => ProgresoActividad) => {
      setEstado((prev) => {
        const actual = prev[act.id] ?? estadoInicial(act);
        return { ...prev, [act.id]: fn(actual) };
      });
    },
    [],
  );

  const togglePaso = useCallback(
    (act: Actividad, index: number) =>
      mutar(act, (p) => ({
        ...p,
        pasos: p.pasos.map((v, i) => (i === index ? !v : v)),
      })),
    [mutar],
  );

  const toggleChecklist = useCallback(
    (act: Actividad, index: number) =>
      mutar(act, (p) => ({
        ...p,
        checklist: p.checklist.map((v, i) => (i === index ? !v : v)),
      })),
    [mutar],
  );

  const setReflexion = useCallback(
    (act: Actividad, texto: string) => mutar(act, (p) => ({ ...p, reflexion: texto })),
    [mutar],
  );

  const estaCompleta = useCallback(
    (act: Actividad): boolean => {
      const p = estado[act.id];
      if (!p || p.checklist.length === 0) return false;
      return p.checklist.every(Boolean);
    },
    [estado],
  );

  const value = useMemo(
    () => ({ obtener, togglePaso, toggleChecklist, setReflexion, estaCompleta }),
    [obtener, togglePaso, toggleChecklist, setReflexion, estaCompleta],
  );

  return <ProgresoContext.Provider value={value}>{children}</ProgresoContext.Provider>;
}

export function useProgreso(): ProgresoContextValue {
  const ctx = useContext(ProgresoContext);
  if (!ctx) throw new Error('useProgreso debe usarse dentro de <ProgresoProvider>.');
  return ctx;
}
