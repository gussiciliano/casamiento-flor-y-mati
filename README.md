# Flor & Mati · 14.02.2027

Web del casamiento de Flor y Mati. Es un sitio estático (HTML, CSS y JavaScript, sin dependencias), listo para publicar con GitHub Pages.

## Estructura

```
index.html        la página
css/styles.css    estilos y animaciones
js/main.js        cuenta regresiva, fotos que se dan vuelta, juego de las rosas, carrusel, sorpresa en video, música y copiar datos
images/           fotos e ilustraciones
video/            video de la sorpresa
audio/            música de fondo
tools/            script que genera la música (opcional)
```

## La sorpresa de las 5 rosas

Hay 5 rosas escondidas en distintas secciones. Al tocar las 5 se abre automáticamente una sorpresa con el video `video/sorpresa.mp4`. El video se reproduce automáticamente, sin audio, y tiene controles para el invitado.

## Instagram

La sección **“Nuestro Instagram”**, debajo del dress code, lleva a [@matiassss.1](https://www.instagram.com/matiassss.1). Si cambia la cuenta, buscá ese link en `index.html`.

## Cuenta regresiva y música

La cuenta regresiva es automática: se calcula en el navegador con la fecha de `WEDDING` (arriba de todo en `js/main.js`) y se actualiza cada segundo. No hay que tocar nada más. Cuando llega la fecha, queda en cero y el texto cambia a “¡ya nos casamos!”.

La web intenta iniciar la música automáticamente al entrar. Algunos navegadores bloquean la reproducción automática con sonido; en ese caso, la música vuelve a intentar arrancar con la primera interacción en la página, y también se puede controlar con el botón redondo de la nota abajo a la derecha. La pista incluida, `audio/nuestra-cancion.mp3`, es instrumental y original, generada con `tools/generate-music.py`, así que no tiene derechos de autor.

Para usar otra canción:

1. Guardala como `audio/nuestra-cancion.mp3` (reemplazando la actual). Si la tenés en MP3, descomentá la línea del `<source>` MP3 que está en `index.html` y guardala como `audio/nuestra-cancion.mp3`.
2. Si querés que suene más fuerte o más suave, cambiá `VOLUME` en `js/main.js` (0.38 por defecto).

## Publicar en GitHub Pages

1. Creá un repositorio nuevo en GitHub y subí todo el contenido de esta carpeta (que `index.html` quede en la raíz).
2. En el repo, andá a **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guardá.
4. En uno o dos minutos la web queda en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

## Qué falta completar

Buscá los textos entre corchetes en `index.html`:

- `[Nombre del salón]`, `[Dirección]`, `[Localidad, provincia]`
- `[hora]` de cada momento del timeline
- Datos bancarios: `[Banco]`, `[alias.en.pesos]`, `[CBU]`, `[Nombre del titular]` (cambialos en el texto **y** en el atributo `data-copy` de cada botón)
- Los links `href="#"` de “Cómo llegar”, “Agendar la fecha” y “Ver en el mapa”

Para cambiar la fecha u hora del casamiento, editá `WEDDING` al principio de `js/main.js` y los textos de fecha en `index.html`.
