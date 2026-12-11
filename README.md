# VIRAL 404 · Business City

Ciudad digital isométrica e interactiva de **Viral 404**, pensada para abrirse con un QR en eventos. Cada distrito muestra una parte del trabajo y todos se conectan alrededor de Viral 404.

Sitio estático: HTML, CSS y JavaScript, sin librerías ni compilación.

## Publicar con GitHub Pages
1. Sube el contenido de esta carpeta a la raíz de un repositorio (el `index.html` debe quedar en la raíz).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En uno o dos minutos queda en `https://<usuario>.github.io/<repositorio>/`. Ese enlace es el que va en el QR.

Para probarlo en tu computador, abre una terminal en esta carpeta y ejecuta `python -m http.server 8404`; luego entra a `http://localhost:8404`.

## Distritos
| Distrito | Contenido |
|---|---|
| 01 Inmobiliario | Los 7 pasos de la comercialización, Vórtice y sus proyectos, dashboard de análisis de anuncios (datos de ejemplo), agentes y herramientas, ZUBA y Delav Capital |
| 02 Arquitectura | Pestañas: locales (peluquería, antes y render), fachadas, oficina y cocina |
| 03 Creativo | Pestañas: branding (logos y marcas) y fotografía (cámara con obturador) |
| 04 Tecnológico | Pestañas: cripto y Web3, herramientas digitales y software (accesspark) |
| 05 Negocios | Food City (con Rappi y DiDi), auditorías de restaurantes, Nómada, Calé, La Ostería, Alma Pilates |
| 06 Portafolio | Todos los casos con filtros |
| 07 Oro Paisa | Marca propia: vitrina de joyas y la Gran Rifa |
| Centro | Viral 404: qué distritos se unen en cada cliente, tarjeta y contacto |

## Editar
- Textos, enlaces, WhatsApp y datos de la rifa: `js/config.js`.
- Casos y contenido de cada distrito: `js/app.js` (objetos `CASES` y `CONTENT`).
- Dibujo de la ciudad: `js/city.js`. Estilos: `css/styles.css`.
- Imágenes: `assets/img/` (cada una en dos tamaños: `nombre.webp` y `nombre-s.webp`).

## Pendiente
- Rifa de Oro Paisa: es la imagen del flyer; el sorteo es el 2 de enero de 2027.
- Dashboard inmobiliario: los números son de ejemplo, no datos reales de un cliente.
