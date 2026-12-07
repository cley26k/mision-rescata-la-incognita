# Misión: Rescata la incógnita

Aventura de acertijos para 2.º de secundaria sobre ecuaciones lineales. Se juega solo o en pareja, en computadora o tableta, en unos 25 minutos.

X, el robot de mantenimiento de la Estación Álgebra, quedó encerrado en la cápsula de la cámara de rescate: usó, sin comprobarla, una de dos resoluciones de la ecuación del seguro. Sin X, la estación se apaga al amanecer.

Antes de jugar, una historia por viñetas (clic para avanzar) presenta a X, qué le pasó y por qué hay que rescatarlo.

1. **Afuera:** un solo camino iluminado, con flechas en el suelo, recorre las paradas en orden: campamento (Dra. Ibarra) → invernadero (Martina) → camión de arepas (Bruno) → antena (Emma) → búnker. Cada persona aporta una pista; la compuerta se abre con el código de Emma. Glorp ofrece un acertijo opcional.
2. **Archivo de símbolos:** etiquetar incógnita, coeficiente y términos independientes en tres ecuaciones escritas en distinto orden (a·x + b = c, c = b + a·x, b + a·x = c).
3. **Taller de operaciones inversas:** aplicar la misma operación a ambos miembros (una calibración de un paso y otra de dos pasos), con la ecuación en una pantalla grande.
4. **Cámara de equilibrio:** tres ecuaciones en la balanza (x + b = c, a·x = c y a·x + b = c) con los martillos extractor (−1) y repartidor (÷).
5. **Cámara de rescate (Actividad 6.2):** el proyector muestra las resoluciones de Martina y Emma; en la mesa de análisis se marca el primer paso con error y el motivo (a·x y b no son términos semejantes); en la consola se completa la frase que justifica el paso correcto.

Al entrar a cada sala, una guía por páginas explica el desafío con calma; todas se pueden volver a leer con el botón del libro o la tecla `I`. Los diálogos esperan un clic (o E/Enter) para avanzar. Después de dos errores seguidos aparece una tarjeta de pista; `H` pide pistas en cualquier momento.

El final muestra el tiempo, las respuestas incorrectas, las pistas usadas y los retos resueltos sin errores ni pistas, con los personajes celebrando y el botón **Volver a intentar** (nueva partida con números nuevos).

**Números aleatorios:** cada partida sortea sus ecuaciones, así cada pareja trabaja con números distintos.

## Jugar

Abre `index.html` en un navegador con WebGL 2 (Chrome, Edge, Firefox o Safari actualizados). Es un solo archivo autocontenido y ocupa toda la pantalla, se adapta a cualquier tamaño de ventana.

Controles: Nia `WASD` + `E` (salta con `Espacio`) · Teo `flechas` + `Enter` (salta con `0`) · en solo, cualquiera de los dos · `I` instrucciones · `H` pista · `Esc` pausa · en tableta, tocar el suelo y los objetos.

## Estilo visual

Diorama 2.5D con cámara inclinada: motor WebGL 2 propio (sin librerías), sombras suaves, luces de color por sala, personajes con esqueleto animado (caminar, recoger, celebrar), pantallas de las máquinas con texto vivo, bloom y viñeta. Modelos de Kenney (CC0).

## Estructura

- `index.html`: el juego listo para publicar.
- `build/src3d.html`: código del juego (lógica, render 3D, interfaz) con marcadores para los recursos.
- `build/engine.js`: motor 2.5D (WebGL 2, sombras, piel esquelética, posprocesado).
- `build/world.js`: mundo exterior, misterio, NPC, Oopi, salto y escalada (incluido en `src3d.html`).
- `build/v11.js`: problemas aleatorios y Actividad 6.2 (incluido en `src3d.html`).
- `build/v14.js`: historia, diálogos con clic, guías por sala, camino lineal, salas rediseñadas, pistas por errores y final con estadísticas (incluido en `src3d.html`).
- `build/render3d.js`: render de las salas (copia de referencia; ya está incluido en `src3d.html`).
- `build/pack.json`, `pack.bin`, `tex_*.png`: modelos 3D y animaciones ya procesados.
- `build/sfx.json`: sonidos.
- `build/build.py`: genera `index.html` (`cd build && python3 build.py`).
- `build/bake.py`: vuelve a procesar los modelos desde los zip de Kenney (Mini Characters, Space Station, Factory, Nature, Survival, Space, Car y Furniture) con numpy y Pillow.

## Créditos

Ver `CREDITS.md`.
