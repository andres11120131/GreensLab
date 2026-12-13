# Arquitectura de Green's Lab

Diagramas interactivos hechos con [Archify](https://github.com/tt-a1i/archify) (v3.2.0). Descarga el archivo `.html` y ábrelo en el navegador: se puede hacer zoom, seguir rutas y exportar a PNG o SVG.

| Archivo | Qué muestra |
|---|---|
| [arquitectura-app.html](arquitectura-app.html) | Módulos de la app: interfaz, motor de cálculo, módulos de código, exportadores, guardado de archivos (PDF/A y firma) y las tres plataformas (Windows, Android, navegador). |
| [flujo-de-diseno.html](flujo-de-diseno.html) | Flujo de diseño de un recipiente: de los datos de planta a los archivos, en las etapas Dimensionar, Verificar y Entregar. |

Cada caja enlaza a las líneas de código que la respaldan, fijadas al commit `3083142`. Si el código cambia mucho, regenere los diagramas desde `fuente/`:

```bash
git clone https://github.com/tt-a1i/archify.git ~/archify-skill
node ~/archify-skill/archify/bin/archify.mjs finalize architecture docs/arquitectura/fuente/arquitectura-app.json docs/arquitectura/arquitectura-app.html --repo-root . --quality showcase
node ~/archify-skill/archify/bin/archify.mjs finalize workflow docs/arquitectura/fuente/flujo-de-diseno.json docs/arquitectura/flujo-de-diseno.html --repo-root . --quality showcase
```

(actualice antes `meta.repository.revision` y los números de línea en `sources`).
