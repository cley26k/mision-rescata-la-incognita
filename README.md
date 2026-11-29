# Misión: Rescata la incógnita

Aventura de acertijos para 2.º de secundaria sobre ecuaciones lineales. Se juega solo o en pareja, en computadora o tableta, en unos 25 minutos.

X, el robot de mantenimiento, quedó atrapado en la cámara de rescate. Los técnicos siguen sus huellas por cuatro salas:

1. **Archivo de símbolos**: identificar incógnita, coeficiente, términos independientes y miembros.
2. **Taller de operaciones inversas**: aplicar la misma operación a ambos miembros.
3. **Cámara de equilibrio**: balanza con extractor (restar) y repartidor (dividir); comprobar x = 5.
4. **Cámara de rescate**: encontrar el primer error del registro de X, reconstruir, comprobar y justificar.

## Jugar

Abre `index.html` en un navegador. Es un solo archivo autocontenido: gráficos y sonidos van incrustados. Las tipografías se cargan de Google Fonts (sin internet usa fuentes del sistema).

Controles: Nia `WASD` + `E` · Teo `flechas` + `Enter` · en solo, cualquiera de los dos y `Espacio` · `Esc` pausa · en tableta, tocar el suelo y los objetos.

## Estructura

- `index.html`: el juego listo para publicar.
- `build/src.html`: código fuente con marcadores para los recursos.
- `build/atlas.png`, `atlas.json`, `sfx.json`: recursos ya procesados.
- `build/build.py`: genera `index.html` a partir de `src.html` y los recursos (`cd build && python3 build.py`).
- `build/build_assets.py`: regenera el atlas y los sonidos desde los paquetes de Kenney (necesita Pillow, `rsvg-convert` y `ffmpeg`, y los zip descomprimidos en `build/kenney/`).

## Créditos

Ver `CREDITS.md`.
