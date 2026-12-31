# Plantilla EDE 2027

Un sitio de tres páginas, listo para personalizar con tu agente. Está hecho con HTML, CSS y JavaScript planos: no hay que instalar ni compilar nada. Para verlo, abrí `index.html` con doble clic.

## Qué es cada archivo

| Archivo | Qué es | Cuándo se toca |
|---|---|---|
| `index.html` | La página de inicio: propuesta, problema, qué te llevás, cómo funciona, prueba, preguntas y contacto, con el formulario | Lecciones 8, 9 y 10 |
| `gracias.html` | Lo que ve la persona después de enviar el formulario | Lecciones 8 y 10 |
| `privacidad.html` | La política de privacidad, en borrador. Se completa en la lección 13 | Lección 13 |
| `estilos.css` | Los colores, las letras y las medidas. Los colores están arriba de todo, con su contraste al lado | Lección 9, si un contraste no pasa |
| `formulario.js` | Lo que envía el formulario a tu planilla | Lección 10: se pega tu dirección, la que termina en `/exec` |
| `apps-script/formulario.gs` | El código que se copia y se pega en Google Apps Script. Guarda cada contacto como una fila | Lección 10: se copia, no se modifica |
| `img/` | Las imágenes del sitio. Trae una ilustración de muestra | Cuando sumes tus fotos |
| `LEEME-PLANTILLA.md` | Este archivo | No hace falta tocarlo |

## Los textos entre corchetes

- `[Tu …` es un texto de ejemplo. Se reemplaza en la lección 8 con lo que dice tu `CONTEXTO.md`. No tiene que quedar ninguno.
- `[Falta: …` marca un dato que no está. Se completa o se saca la sección.
- `[Se completa en la lección 13: …` está solo en `privacidad.html`. Dejalo como está hasta esa lección.

## Lo que no va en estos archivos

Tu sitio y tu repositorio son públicos. No escribas contraseñas, claves, ni datos de tus clientes en ningún archivo de esta carpeta.

El formulario trae un campo escondido, `sitio_web`. Es una trampa para robots: no lo saques.

## Licencia

Podés usar, cambiar y publicar esta plantilla, también para trabajos pagos. La ilustración de `img/` es de Adaptaris y tiene la misma licencia.

MIT License

Copyright (c) 2027 Adaptaris

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
