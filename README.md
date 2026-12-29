# RETROVERSE — The Arcade Multiverse

Salón recreativo de ocho juegos originales que celebra las décadas de 1970, 1980 y 1990. 

## Ejecutar
Abre `index.html` en Chrome, Edge o Firefox. No necesita instalación ni internet. También se puede servir con `python -m http.server 8000` desde esta carpeta y abrir http://localhost:8000.

## Juegos
- Rift Patrol: disparos y oleadas.
- Gravito: supervivencia espacial.
- Forge Ascent: plataformas y recolección.
- Prism Break: precisión y rebotes.
- Circuit Ghost: infiltración en un laberinto.
- Hypersonic Run: velocidad de tres carriles.
- Iron Circuit: lucha en dos asaltos ganados.
- Phantom Edge: duelo cenital con armas de energía.

Las fechas representan la ambientación de cada recreativa ficticia, no fechas de publicación de juegos reales.

## Controles
Flechas o WASD, Espacio/Z (A), X/Mayús (B); P/Esc pausa. Mando estándar y botones táctiles disponibles. Los juegos y la interfaz tienen indicaciones específicas.

Los créditos son virtuales y gratuitos: el botón + recarga cinco. El progreso (récords, partidas, victorias e insignias) se guarda en localStorage del navegador; puede exportarse e importarse como JSON. No hay servidor, cuenta, telemetría ni compras. El sonido consiste en efectos sintetizados originales, activables desde la cabecera.

## Estructura
- index.html: interfaz y navegación.
- style.css: tema y diseño adaptable.
- games.js: motor de cada recreativa y funciones de dibujo.
- app.js: catálogo, entrada, bucle, créditos, insignias y persistencia.

Todos los juegos, gráficos y sonidos son originales. No se incluyen ROMs o assets de recreativas comerciales.

Edición inicial: 8 máquinas jugables, representación 2D del salón; no incluye todavía 50 máquinas, multijugador o exploración 3D.

## Pruebas opcionales para desarrollo
Con Node.js instalado: `npm install`, `npm test` (motores y renderizado) y `npx playwright install chromium`, `npm run test:browser` (navegación, pausa, persistencia y vista móvil). La aplicación no necesita esas dependencias para jugar.

El motor superó las pruebas automatizadas de renderizado, simulación y victoria de los ocho juegos; la prueba de navegador no se pudo completar en el entorno de creación por falta del ejecutable Chromium.
