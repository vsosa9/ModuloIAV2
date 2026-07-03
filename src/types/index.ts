// Modelo de datos del Módulo de IA (CTC).
// La estructura está pensada para 3 rutas. En la Fase 1 solo "explorador"
// tiene contenido, pero los tipos ya soportan "creador" e "innovador".

export type Ruta = 'explorador' | 'creador' | 'innovador';

export type Dimension =
  | 'lenguaje'
  | 'decisiones'
  | 'creacion'
  | 'trabajo'
  | 'sociedad';

export interface Actividad {
  /** Identificador único y estable (p. ej. "A1"). Se usa como key y en el archivo descargado. */
  id: string;
  /** Ruta a la que pertenece la actividad. */
  ruta: Ruta;
  /** Dimensión pedagógica, para agrupar entre rutas. */
  dimension: Dimension;
  /** Título visible de la actividad. */
  titulo: string;
  /** Emoji representativo mostrado en la tarjeta. */
  emoji: string;
  /** Tiempo estimado (texto libre, p. ej. "50–60 min"). */
  tiempoEstimado: string;
  /** Herramientas necesarias (texto). La primera se muestra como principal. */
  herramientas: string[];
  /** Claves de las plataformas usadas (para mostrar sus logos). Ver PLATAFORMAS. */
  plataformas: string[];
  /** Objetivo de aprendizaje. */
  objetivo: string;
  /** Frase motivadora que abre la actividad. */
  detonante: string;
  /** Pasos numerados. Cada paso tiene su propio checkbox de progreso. */
  pasos: string[];
  /** Imágenes referenciales opcionales por índice de paso (0-based). */
  imagenesPasos?: Record<number, string>;
  /** Descripción del mini-producto que se lleva el estudiante. */
  miniProducto: string;
  /** Ejemplo (prompt o guía) para orientar al estudiante en la actividad. */
  ejemploPrompt: { titulo: string; texto: string };
  /** Criterios de autoevaluación (típicamente 4). Completar todos marca la actividad como completa. */
  checklist: string[];
  /** Alternativa para hacer la actividad sin conexión. */
  planB: string;
}

export interface RutaInfo {
  id: Ruta;
  nombre: string;
  emoji: string;
  descripcion: string;
  /** false => se muestra deshabilitada con estado "Próximamente". */
  disponible: boolean;
}

export interface DimensionInfo {
  label: string;
  color: string;
}

export interface PlataformaInfo {
  nombre: string;
  color: string;
  /** URL del logo importado con ES Modules. */
  logo: string;
  /** Enlace oficial al que ingresa el estudiante. */
  url: string;
}
