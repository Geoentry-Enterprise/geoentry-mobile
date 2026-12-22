# GeoEntry Mobile

App móvil (Expo SDK 54 / React Native 0.81) de GeoEntry. Detecta cuando llegas o sales de tus zonas
(ubicación en segundo plano), lo registra en el backend y permite configurar el ESP32 del hogar.

## Requisitos
Node 22, una cuenta gratuita en [expo.dev](https://expo.dev) y, para compilar el APK, `eas-cli` (`npm i -g eas-cli`).

## Configuración
| Variable | Descripción |
|---|---|
| `EXPO_PUBLIC_API_URL` | URL del REST con `/api`. Por defecto, producción de GeoEntry. |

Supabase (URL y anon key, públicas por diseño) están en `src/supabase/supabase-client.ts`.
**Nunca** pongas aquí la `service_role` ni claves de IA.

## Desarrollo
```bash
npm ci
npx expo start          # Expo Go
npx tsc --noEmit        # tipos (lo ejecuta el CI)
```
Expo Go sirve para probar pantallas, pero la **ubicación en segundo plano** y algunas funciones nativas
necesitan un build real.

## Compilar el APK (EAS)
```bash
eas login
eas build -p android --profile preview      # APK para instalar a mano
```
Antes de compilar:
1. **Google Maps:** las pantallas de mapa usan `react-native-maps` con Google. Sin una API key en
   `app.json` (`android.config.googleMaps.apiKey`, restringida a *Maps SDK for Android*) el mapa sale gris.
2. El proyecto ya está vinculado a la cuenta de Expo del equipo (`extra.eas.projectId` y `owner` en `app.json`).
   Si lo usas con otra cuenta, borra ese bloque y ejecuta `eas init`.

## Cómo habla con el backend
Todas las llamadas pasan por `src/services/apiService.ts` (`makeRequest`), que añade
`Authorization: Bearer <access_token de Supabase>`. Sin sesión el backend responde 401.

## Aprovisionar un ESP32
En *Dispositivos → +*:
1. Con internet, la app pide al backend una **API key** para este dispositivo (rota la anterior).
2. Enciende el ESP32: crea la red `GeoEntry-XXXX` **con contraseña**, que solo aparece en su monitor serie.
3. Conecta el teléfono a esa red y envía el WiFi de casa; la app entrega también la API key.

Detalles del firmware en `geoentry-iot/SEGURIDAD.md`.

## Calidad
El CI (`.github/workflows/ci.yml`) ejecuta el typecheck en cada push y PR a `main`/`develop`.
Pendiente: tests de pantallas y servicios, y retirar los `console.log` (hay ~90).
