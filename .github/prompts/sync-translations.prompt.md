---
description: 'Sincronizar una clave de traduccion nueva en los catalogos de i18n manteniendo paridad estructural'
---

Sincroniza los catalogos de traduccion del proyecto:

1. Lee los catalogos en `src/assets/i18n/` (todos los idiomas definidos).
2. Detecta claves presentes en un idioma y ausentes en otro (compara recursivamente el arbol JSON).
3. Para cada clave faltante, propone una traduccion coherente con el tono del idioma destino y anadela en la MISMA posicion jerarquica que en el idioma de referencia.
4. Manten el formato existente: indentacion de 2 espacios, acentos preservados, salto de linea final.
5. Verifica que las claves usadas en el codigo existan en todos los catalogos; lista cualquier clave huerfana (usada en codigo pero sin entrada, o definida pero sin uso).
6. Ejecuta `node .github/tools/validate-translations.mjs` si aplica y `npm test`; confirma que siguen en verde.

Muestra un resumen de claves anadidas por idioma y de inconsistencias detectadas.