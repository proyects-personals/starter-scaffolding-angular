---
description: 'Ejecutar el pipeline completo de calidad local (lint, prettier, tipos, tests, build) y corregir lo que falle'
---

Ejecuta el pipeline de calidad del proyecto en orden y corrige cualquier fallo antes de continuar al siguiente paso:

1. `npm run lint` — si falla, aplica `npm run lint:fix` y corrige los problemas restantes manualmente (sin desactivar reglas).
2. `npm run format:check` — si falla, ejecuta `npm run format`.
3. `npx tsc -p tsconfig.app.json --noEmit` — corrige los errores de tipos sin usar `any` ni suprimir con `@ts-ignore`.
4. `npx tsc -p tsconfig.spec.json --noEmit` — corrige los errores de tipos de los specs.
5. `npm test` — corrige tests rotos; si un cambio de comportamiento lo justifica, actualiza el test y explicalo.
6. `npm run build` — debe terminar en verde.
7. Revisión de estándares del proyecto: verifica que los cambios cumplan la estructura en capas, que toda UI sea responsive con Tailwind + DaisyUI (`sm:`, `md:`, `lg:`, `xl:`), que NO se hayan añadido librerías de UI con licencia (PrimeNG, Kendo, etc.) y que todo lo agregado tenga su spec. Si falta algo, repórtalo (y corrígelo si el usuario lo pidió).
8. Revisión de documentación JSDoc: los exports nuevos deben tener bloque JSDoc con `@description`/`@author`/`@version`, y la descripción no debe contener caracteres especiales (emojis, flechas, símbolos unicode) — solo letras con acentos, números, espacios y puntuación básica.

Reporta al final un resumen de qué fallaba y qué corregiste. No hagas cambios no relacionados con los fallos encontrados. **No ejecutes `git commit` ni `git push`**: deja los cambios en el working tree y muestra el `git status` final para que el usuario decida.