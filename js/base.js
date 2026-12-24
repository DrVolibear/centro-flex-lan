// Base de datos compartida (Firebase Firestore). Todos leen; para guardar hace falta el código del equipo.
import {firebaseConfig, emulador} from './config.js?v=20261224m';
const CDN = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';
const DE_ANTES = ['W', 'T', 'K', 'I', 'R', 'M'];
const COLECCIONES = ['comps', 'pools', 'config'];

// alCambiar(coleccion, {id: datos}); alError(). Devuelve null si el sitio todavía no tiene base configurada.
export async function conectar(alCambiar, alError) {
  if (!firebaseConfig.projectId) return null;
  const [A, F, U] = await Promise.all([import(CDN + 'app.js'), import(CDN + 'firestore.js'), import(CDN + 'auth.js')]);
  const app = A.initializeApp(firebaseConfig), db = F.getFirestore(app), auth = U.getAuth(app);
  if (emulador) {
    F.connectFirestoreEmulator(db, '127.0.0.1', 8080);
    U.connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings: true});
  }
  for (const c of COLECCIONES) {
    F.onSnapshot(F.collection(db, c), q => {
      const o = {};
      q.docs.forEach(d => { o[d.id] = d.data(); });
      alCambiar(c, o);
    }, alError);
  }
  const base = {
    jugador: null,
    // el código se comprueba en las reglas de la base, no en esta página
    async entrar(codigo, jugador) {
      const {user} = auth.currentUser ? {user: auth.currentUser} : await U.signInAnonymously(auth);
      const ref = F.doc(db, 'miembros', user.uid);
      if (!codigo) codigo = (await F.getDoc(ref)).data()?.codigo || ''; // ya es del equipo: solo cambia de jugador
      await F.setDoc(ref, {codigo, jugador: DE_ANTES.includes(jugador) ? jugador : 'W'}); // las reglas solo conocen estas letras; la de alguien nuevo se recuerda en este navegador
      try { localStorage.setItem('flex-miembro', jugador); } catch {}
      base.jugador = jugador;
    },
    async salir() { await U.signOut(auth); base.jugador = null; },
    // 'ok' al confirmar el servidor; 'espera' si no hay internet y queda pendiente
    async guardar(col, id, datos) {
      const ref = F.doc(db, col, id), envio = datos ? F.setDoc(ref, datos) : F.deleteDoc(ref);
      return Promise.race([envio.then(() => 'ok'), new Promise(r => setTimeout(r, 8000, 'espera'))]);
    }
  };
  await auth.authStateReady();
  if (auth.currentUser) {
    try {
      const m = await F.getDoc(F.doc(db, 'miembros', auth.currentUser.uid));
      if (m.exists()) { let l = ''; try { l = localStorage.getItem('flex-miembro') || ''; } catch {} base.jugador = /^[A-Z]$/.test(l) ? l : m.data().jugador; }
    } catch { /* sin conexión: podrá entrar después */ }
  }
  return base;
}
