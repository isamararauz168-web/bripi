# Bripi

Aplicación educativa de matemáticas (MVP)

Ahora con soporte PWA para funcionar offline y poder instalarse desde el navegador.

Instrucciones rápidas:

1. Copia las variables de Firebase a un archivo `.env.local` con prefijo `VITE_` (ej. VITE_FIREBASE_API_KEY)
2. Instala dependencias: `npm install`
3. Ejecuta: `npm run dev`
4. Para probar PWA/offline: en la build (npm run build) sirve el contenido, abre la app y verifica que el navegador ofrezca "Instalar" o "Agregar a la pantalla de inicio". También puedes probar usando las herramientas de devtools -> Application -> Service Workers.

Esta rama crea el scaffold inicial (React + TypeScript + Vite) y componentes básicos de práctica, además del manifiesto PWA, icono (stickman) y service worker para soporte offline.
