# Flor & Mati · 14.02.2027

Web del casamiento de Flor y Mati. Es un sitio estático (HTML, CSS y JavaScript, sin dependencias), listo para publicar con GitHub Pages.

## Estructura

```
index.html        la página
css/styles.css    estilos y animaciones
js/main.js        cuenta regresiva, fotos que se dan vuelta, juego de las rosas, carrusel y copiar datos
images/           fotos e ilustraciones
```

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
