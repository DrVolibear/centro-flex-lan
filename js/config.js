// Datos públicos del proyecto de Firebase (no son secretos: lo que protege la base son sus reglas).
export const firebaseConfig = {
  apiKey: 'AIzaSyAnIyyxjWb5VbKFhiWLSV4Q-4GzpK44OQY',
  authDomain: 'centro-flex-lan.firebaseapp.com',
  projectId: 'centro-flex-lan',
  appId: '1:764843590759:web:c7826188f63019c4c000c2'
};
// true solo para probar en esta computadora con el simulador de Firebase
export const emulador = false;
// servidor que le pregunta a Riot al momento (carpeta servidor/); vacío = solo lo publicado
// en quinteto.app contesta la misma dirección
export const SERVIDOR = globalThis.location?.hostname === 'quinteto.app' ? 'https://quinteto.app' : 'https://centro-flex-lan.drvolibear.workers.dev';
