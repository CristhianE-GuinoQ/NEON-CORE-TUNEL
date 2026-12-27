# Neon Core Tunnel

Experiencia audiovisual ASCII interactiva, desarrollada con HTML, CSS, JavaScript y Canvas. Un túnel de caracteres y partículas evoluciona desde el caos rojo hasta un ojo azul que responde al cursor; una onda dorada culmina la secuencia y da paso al reinicio automático.

## Demostración

![Neon Core Tunnel: ciclo completo de la animación ASCII](docs/neon-core-tunnel.gif)

**[🌐 Ver demostración](https://cristhiane-guinoq.github.io/NEON-CORE-TUNEL/)**

## Características

- Renderizado procedural de caracteres ASCII sobre Canvas, sin imágenes de video como fondo.
- Secuencia continua de 23 segundos: entropía roja, alineación azul, definición del ojo, onda dorada, parpadeo y onda azul final.
- Reinicio automático e inmediato al terminar cada ciclo.
- Mirada que sigue al cursor y vuelve suavemente al centro cuando no hay movimiento.
- Respuesta al clic o al tacto sin detener la animación.
- Encuadre adaptable a teléfonos, tablets, portátiles y monitores.
- Banda sonora MP3 incluida localmente, sincronizada con la escena.

## Archivos

| Archivo | Función |
| --- | --- |
| `index.html` | Entrada web, estilos de pantalla completa y elemento de audio. |
| `tunnel.js` | Motor Canvas: geometría, partículas, iris, párpados, ondas, seguimiento, temporización y audio. |
| `visual-cues.js` | Datos numéricos de pulsos y geometría utilizados por el motor. |
| `glyphs.png` | Atlas de 39 caracteres ASCII para reutilizar sus máscaras. |
| `assets/music.mp3` | Música del proyecto, sin depender de servicios externos. |
| `src/neon_core_tunnel.py` | Código Python original de la animación de referencia. |
| `src/ascii_animator.py` | Motor auxiliar Python original. |
| `docs/neon-core-tunnel.gif` | Demostración renderizada del ciclo web. |

Los dos archivos Python se conservan tal como fueron entregados. Son el renderizador original de video, no dependencias de la aplicación web. Su ejecución independiente utiliza Python, NumPy, Pillow y FFmpeg; no se necesitan para abrir `index.html`.


## Autor

**CristhianG · Neon Core Tunnel**
