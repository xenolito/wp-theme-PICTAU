# Libro de estilo BALANZIA (fuente exportable)

- `libro-de-estilo-balanzia.md`: el documento completo en un solo Markdown (libro de marca, componentes, implementación en WordPress y anexo de tokens), con metadatos YAML para Pandoc.
- `tokens.json`: los tokens (colores claro/oscuro, tipografía, espaciado, radios, sombras y bordes).
- `logos/`: el logotipo en SVG (naranja, blanco y gris).

La versión navegable con ejemplos en vivo es el artefacto "Balanzia — Libro de estilo" en Claude. Si se edita allí, hay que regenerar estos ficheros.

## Exportar

```bash
cd .claude/docs/libro-de-estilo
pandoc libro-de-estilo-balanzia.md -o libro-de-estilo-balanzia.docx              # Word
pandoc libro-de-estilo-balanzia.md -s --toc -o libro-de-estilo-balanzia.html      # HTML
pandoc libro-de-estilo-balanzia.md --toc --pdf-engine=weasyprint -o libro-de-estilo-balanzia.pdf  # PDF
```
