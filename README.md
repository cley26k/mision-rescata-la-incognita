# Misión: Rescata la incógnita

Aventura de acertijos para 2.º de secundaria sobre ecuaciones lineales. Se juega solo o en pareja, en computadora o tableta, en unos 25 minutos.

X, el robot de mantenimiento, quedó atrapado en la cámara de rescate. Los técnicos siguen sus huellas por cuatro salas:

1. **Archivo de símbolos**: identificar incógnita, coeficiente, términos independientes y miembros.
2. **Taller de operaciones inversas**: aplicar la misma operación a ambos miembros.
3. **Cámara de equilibrio**: balanza con extractor (restar) y repartidor (dividir); comprobar x = 5.
4. **Cámara de rescate**: encontrar el primer error del registro de X, reconstruir, comprobar y justificar.

## Jugar

Abre `index.html` en un navegador con WebGL 2 (Chrome, Edge, Firefox o Safari actualizados). Es un solo archivo autocontenido: modelos 3D, texturas, motor y sonidos van incrustados; funciona sin internet (las tipografías vienen de Google Fonts y, sin conexión, se usan las del sistema).

Controles: Nia `WASD` + `E` · Teo `flechas` + `Enter` · en solo, cualquiera de los dos y `Espacio` · `Esc` pausa · en tableta, tocar el suelo y los objetos.

## Estilo visual

Diorama 2.5D con cámara inclinada: motor WebGL 2 propio (sin librerías), sombras suaves, luces de color por sala, personajes con esqueleto animado (caminar, recoger, celebrar), pantallas de las máquinas con texto vivo, bloom y viñeta. Modelos de Kenney (CC0).

## Estructura

- `index.html`: el juego listo para publicar.
- `build/src3d.html`: código del juego (lógica, render 3D, interfaz) con marcadores para los recursos.
- `build/engine.js`: motor 2.5D (WebGL 2, sombras, piel esquelética, posprocesado).
- `build/render3d.js`: render de las salas (copia de referencia; ya está incluido en `src3d.html`).
- `build/pack.json`, `pack.bin`, `tex_*.png`: modelos 3D y animaciones ya procesados.
- `build/sfx.json`: sonidos.
- `build/build.py`: genera `index.html` (`cd build && python3 build.py`).
- `build/bake.py`: vuelve a procesar los modelos desde los zip de Kenney (Mini Characters, Space Station Kit, Factory Kit) con numpy y Pillow.

## Créditos

Ver `CREDITS.md`.
