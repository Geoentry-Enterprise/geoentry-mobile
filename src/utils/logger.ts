/**
 * Logger mínimo. `debug` solo escribe en desarrollo (__DEV__): en el APK de producción
 * no queda rastro de ubicaciones, eventos de proximidad ni respuestas de la API en logcat.
 * `warn` y `error` siguen activos.
 */
export const logger = {
  debug: (...args: unknown[]): void => {
    if (__DEV__) console.log(...args);
  },
  warn: (...args: unknown[]): void => console.warn(...args),
  error: (...args: unknown[]): void => console.error(...args),
};
