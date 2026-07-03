# Módulo de IA · Crack The Code

App web interactiva (Vite + React + TypeScript) con actividades de IA para
estudiantes de secundaria (9°–11°) en Colombia.

> **Fase 1 de 3.** Solo la ruta **Explorador** tiene contenido. La arquitectura ya
> soporta agregar **Creador** e **Innovador** sin tocar componentes: basta con añadir
> objetos `Actividad` a `src/data/actividades.ts` con la ruta correspondiente.

## Cómo ejecutar

```bash
npm install
npm run build      # genera /dist listo para producción
npm run dev        # entorno de desarrollo
npm run preview    # sirve el build de producción localmente
```

El proyecto funciona sin modificar ningún archivo.

## Despliegue

`vite.config.ts` usa `base: './'`, por lo que el mismo build de `dist/` funciona en:

- **GitHub Pages** (incluye subcarpetas de proyecto)
- **Netlify** (publish directory: `dist`)
- **Firebase Hosting** (`public: "dist"`)

## Estructura

```
src/
  assets/images/     imágenes locales (importar con ES Modules)
  components/         componentes genéricos, reutilizables por ruta
    SelectorRuta.tsx  BarraProgreso.tsx  TarjetaActividad.tsx
    Checklist.tsx     PlanB.tsx  VistaActividad.tsx  PantallaInicio.tsx
  context/            ProgresoContext.tsx (estado de sesión)
  data/               actividades.ts  (CONTENIDO — separado de la UI)
  types/              index.ts  (interface Actividad, Ruta, Dimension)
  utils/              descargar.ts  (exporta el .txt del estudiante)
  App.tsx  main.tsx  index.css
```

## Agregar una ruta nueva (Fase 2 / 3)

1. En `src/data/actividades.ts`, pon `disponible: true` en la `RutaInfo` correspondiente.
2. Añade objetos `Actividad` con `ruta: 'creador'` o `ruta: 'innovador'`.

No hay que tocar ningún componente: todos son genéricos y filtran por ruta.

## Imágenes

- Nunca uses rutas como `/src/assets/...` en `src`.
- Impórtalas con ES Modules: `import img from '../assets/images/x.png'`.
- Sin imágenes reales, se usan emojis / SVG inline (nunca URLs placeholder).
