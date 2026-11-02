# Flor & Mati · 14.02.2027

Web del casamiento de Flor y Mati. Es un sitio estático (HTML, CSS y JavaScript, sin dependencias), listo para publicar con GitHub Pages.

## Estructura

```
index.html        la página
css/styles.css    estilos y animaciones
js/main.js        cuenta regresiva, fotos que se dan vuelta, juego de las rosas, carrusel, música, stickers y copiar datos
images/           fotos e ilustraciones
images/stickers/  stickers del pack sorpresa
audio/            música de fondo
tools/            script que genera la música (opcional)
```

## La sorpresa de las 5 rosas

Hay 5 rosas escondidas en distintas secciones. Al tocar las 5 se desbloquea el **pack de stickers** de Flor & Mati: 6 PNG de 512×512 con fondo transparente, con las caras de los dos, el anillo y la propuesta. Se pueden guardar y usar en WhatsApp (en el celular, mantener presionado y elegir “Guardar imagen”; en WhatsApp: **Stickers → Nuevo → desde la galería**).

Los archivos están en `images/stickers/`. Para cambiar o sumar un sticker, agregá el PNG en esa carpeta y editá el bloque `.sticker-grid` de `index.html`: cada sticker es un link `<a download>` con su imagen y su texto alternativo.

## Instagram

La sección **“Nuestro Instagram”**, debajo del dress code, lleva a [@matiassss.1](https://www.instagram.com/matiassss.1). Si cambia la cuenta, buscá ese link en `index.html`.

## Cuenta regresiva y música

La cuenta regresiva es automática: se calcula en el navegador con la fecha de `WEDDING` (arriba de todo en `js/main.js`) y se actualiza cada segundo. No hay que tocar nada más. Cuando llega la fecha, queda en cero y el texto cambia a “¡ya nos casamos!”.

La música arranca solo cuando se toca el botón redondo con la nota, abajo a la derecha (los navegadores no permiten reproducir audio automáticamente). La pista incluida, `audio/nuestra-cancion.m4a`, es instrumental y original, generada con `tools/generate-music.py`, así que no tiene derechos de autor.

Para usar otra canción:

1. Guardala como `audio/nuestra-cancion.m4a` (reemplazando la actual). Si la tenés en MP3, descomentá la línea del `<source>` MP3 que está en `index.html` y guardala como `audio/nuestra-cancion.mp3`.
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

La foto del salón (`images/salon-ejemplo.jpg`) es de ejemplo: reemplazala por la real con el mismo nombre.

Para cambiar la fecha u hora del casamiento, editá `WEDDING` al principio de `js/main.js` y los textos de fecha en `index.html`.
