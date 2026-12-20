# Somos Apoderados

Portada pública de [somosapoderados.cl](https://somosapoderados.cl/), publicada con GitHub Pages desde la raíz de `main`. La aplicación está en [app.somosapoderados.cl](https://app.somosapoderados.cl/) y tiene su propio repositorio.

## Desarrollo local

Desde la raíz del repositorio, ejecuta `python3 -m http.server 3000 --bind 127.0.0.1` y abre [localhost:3000](http://localhost:3000/). Sirve los archivos por HTTP para cargar los iconos SVG. No hay compilación, paquetes ni servicios externos necesarios para la demo.

- `index.html` contiene los textos, enlaces del piloto, metadatos y preguntas frecuentes.
- `styles.css` define la paleta, las vistas adaptables y el comportamiento con movimiento reducido.
- `landing.js` cambia la función que se muestra y copia el correo. Si el navegador rechaza el acceso al portapapeles, selecciona el correo para copiarlo manualmente.
- `assets/` incluye la fuente Montserrat que antes estaba incrustada en el HTML, ilustraciones, iconos, pantallas WebP y la portada social de 1200 × 630 píxeles.

## Demostración y piloto

La demo de siete funciones usa capturas de Somos Apoderados tomadas desde [la revisión 9beabaf de la app](https://github.com/rardiles/somosapoderados-app/commit/9beabaf) con servicios simulados y datos ficticios. No inicia sesión ni consulta la API. Al renovar las capturas, usa datos de prueba y revisa también los textos alternativos y la imagen para compartir.

Los dos botones del piloto llevan a invitaciones reales de grupos de ejemplo. El curso usa la ruta `/i/QBPC9GHE` y la junta de vecinos usa `/i/L3W6E8GD`. Mantén visible la indicación de usar datos ficticios y esperar aprobación manual. La creación de grupos está cerrada. El botón de contacto abre un correo a somosapoderados@gmail.com.

Las cuotas mensuales están incluidas en el uso gratuito de la aplicación. Las familias realizan el pago por fuera de la app y lo informan a la directiva para su revisión.

## Aviso de lanzamiento móvil

La sección `#tiendas` aparece debajo de las dos invitaciones. Google Play y App Store se muestran como «Próximamente». El enlace «Avísame cuando esté disponible» abre un borrador dirigido a somosapoderados@gmail.com para que la persona indique si usa Android o iPhone y lo envíe. La gestión de los avisos es manual. La página no guarda direcciones de correo.

Cuando una versión esté publicada, actualiza solo la tienda correspondiente con su enlace verificado y revisa la pregunta frecuente sobre el uso desde el celular.

## Verificación antes de publicar

1. Revisa los anchos de 320, 390, 768 y 1440 píxeles. Comprueba que las anclas dejen el contenido visible bajo la cabecera.
2. Usa Tab y Enter para recorrer las siete funciones y las siete preguntas frecuentes. Comprueba que solo una función esté seleccionada.
3. Comprueba los enlaces de entrada, las dos invitaciones y los textos legales sin enviar solicitudes de ingreso.
4. Prueba copiar el correo con y sin permiso de portapapeles. El aviso del piloto debe permanecer intacto.
5. Ejecuta Lighthouse móvil sobre el servidor local. El objetivo es al menos 90 en rendimiento y 95 en accesibilidad, buenas prácticas y SEO.
6. Revisa la vista previa del PR antes de integrar. Conserva `CNAME`, `robots.txt` y `sitemap.xml`.
