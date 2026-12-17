# NOTAS — Marea Burgers Landing

## Descripción breve
Landing page estática (one-page) para **Marea Burgers** (Mar del Plata, AR), con estética monocromática urbana/street.  
Objetivo: mostrar marca, menú, burger de la semana y facilitar pedidos por WhatsApp.

## Estructura de archivos
- `index.html` — Estructura y contenido de la landing (hero, cinta, menú, especial, promos oculta, contacto, footer, widget WhatsApp).
- `css/styles.css` — Estilos, variables de color/filtro, layout responsive y animaciones.
- `js/main.js` — Configuración editable, links de WhatsApp/Instagram, menú mobile, burbuja WhatsApp, lógica de burger de la semana y efecto navideño (nieve).
- `assets/img/` — Logo/mascota, favicons, fotos del menú y recursos gráficos.
- `NOTAS.md` — Este documento.

## Constantes / ajustes editables

| Qué | Dónde | Valor actual | Cómo cambiarlo |
|---|---|---|---|
| `WHATSAPP_NUMBER` | `js/main.js` (línea ~27) | `"5492235172478"` | Reemplazar por el número real en formato internacional, solo dígitos, sin `+` (ej. `549223XXXXXXX`). Todos los botones/enlaces de WhatsApp se actualizan solos. |
| `INSTAGRAM_URL` | `js/main.js` (línea ~28) | `"https://www.instagram.com/mareaburgers/"` | Reemplazar por la URL final del perfil. Los enlaces de Instagram (contacto/footer) se actualizan solos. |
| `ESPECIAL_SEMANA` | `js/main.js` (línea ~30) | Objeto con La Sacra | Editar campos del objeto (ver sección siguiente). |
| `TEMA_NAVIDAD` | `js/main.js` (línea ~21) | `activa: true`, `hasta: "2027-01-06"`, `densidad: 1` | `activa: false` apaga el efecto; `hasta` define fecha de apagado automático (YYYY-MM-DD); `densidad` ajusta cantidad (`0.5` menos, `1` normal, `1.5` más). |
| `--foto-filtro` | `css/styles.css` (`:root`, línea ~55) | `none` (fotos a color) | Para volver a blanco y negro: `--foto-filtro: grayscale(1) contrast(1.1);` |

## Cómo actualizar cada semana la “Burger de la semana”
Editar el objeto `ESPECIAL_SEMANA` en `js/main.js`:
- `activa`: `true` para mostrar / `false` para ocultar (oculta sección y enlace de nav).
- `nombre`: nombre de la burger.
- `gancho`: frase corta destacada.
- `descripcion`: descripción.
- `precios`: lista de 1 a 3 tamaños, ej. `{ tamano: "Simple", valor: "$11.000" }`.
- `imagen`: ruta local (`assets/img/especial-semana.jpg`) o URL.

El botón “LA QUIERO” arma el mensaje de WhatsApp usando el `nombre` del objeto.  
Si la imagen local no existe, hay fallback automático a un placeholder en B/N (JS y `onerror` en HTML).

## Cómo reemplazar fotos
- **Ubicación:** `assets/img/`
- **Nombres esperados/recomendados:**
  - Hero: `hero.jpg` (actualmente falta; el hero usa placeholder Unsplash)
  - Menú: `cheeseburger.png`, `oklahoma.png`, `cheesebacon.png`, `la clasica.jpg`, `diavola.jpeg` (nombres actualmente usados)
  - Burger de la semana: `especial-semana.jpg`
  - Logo/mascota: `mascota-logo-sticker.png`, `mascota-hero-sticker.png`
  - Favicons: `favicon.ico`, `favicon-16.png`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`
- **Peso recomendado:** ideal < 350 KB por foto de menú, < 500 KB hero/especial (JPG/WebP optimizado). Las actuales de menú son pesadas (algunas > 2 MB).
- **Formato:** JPG/PNG/WebP. El CSS aplica `object-fit: cover`; el filtro de color/B&N se controla con `--foto-filtro`.

## Cómo apagar el efecto navideño
- **Manual:** en `js/main.js` poner `TEMA_NAVIDAD.activa = false`.
- **Automático por fecha:** cambiar `TEMA_NAVIDAD.hasta` (formato `YYYY-MM-DD`); pasada esa fecha no se ejecuta.
- **Reducir cantidad:** `TEMA_NAVIDAD.densidad` (`0.5` menos, `1.5` más).
- El efecto respeta `prefers-reduced-motion` y se pausa al ocultar la pestaña.

## Pendientes detectados en la auditoría (resumen)
- **Fotos faltantes/locales:** hero usa Unsplash (`index.html` línea ~60); burger de la semana no existe `assets/img/especial-semana.jpg` (hay fallback).
- **Fotos pesadas:** `cheesebacon.png` (~2.29 MB) y `oklahoma.png` (~2.60 MB).
- **Menú (layout):** 5 tarjetas en grilla de 4 columnas en desktop = queda 1 tarjeta sola en la segunda fila (Diavola).
- **Contenido/SEO:** el hero no incluye el texto “BURGERS EN SERIO” (aparece “SMASH BURGER — MAR DEL PLATA”); la cinta no incluye “BURGERS EN SERIO”.
- **Promos ocultas:** siguen con placeholders/Unsplash en código (oculto, pero pendiente si se reactiva).
- **Accesibilidad:** imagen del hero está dentro de contenedor `aria-hidden` pero el `<img>` tiene `alt` descriptivo; varias imágenes decorativas usan `alt=""` (ok). Botones/enlaces principales tienen texto/aria-label.
- **Limpieza:** `assets/img/files.zip` está en assets (revisar si debe quedar).
- **Mobile:** revisar en dispositivo real el widget WhatsApp + globo + burbuja para confirmar que no tape CTA en 375px (hay mitigación por JS al ocultar widget en hero, pero conviene prueba visual).