# Línea de tiempo técnica y de gestión · Proyecto Joomla STG

Paquete estático exportable para Git.

## Archivos

- `index.html`: estructura base.
- `styles.css`: estilos de la línea de tiempo vertical.
- `timeline.js`: datos y render dinámico de hitos.

## Uso

Abrir `index.html` en navegador o integrar el bloque:

```html
<div id="stgTimeline" class="stg-timeline"></div>
<link rel="stylesheet" href="styles.css">
<script src="timeline.js"></script>
```

## Criterio editorial

- No incluye nombres de personas.
- No expone precisiones internas sensibles.
- Enero y febrero de 2026 se mantienen sólo como separadores visuales.
- Los hitos no usan numeración correlativa para evitar confusión con fechas.
