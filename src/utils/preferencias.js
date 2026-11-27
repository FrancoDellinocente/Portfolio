// Preferencias del usuario: tema claro/oscuro, idioma y movimiento reducido.
// El tema sigue al sistema; el botón guarda una elección manual en localStorage
// (index.html la aplica antes del primer pintado).

const CLAVE_TEMA = 'tema';

export const temaActual = () => {
  const elegido = document.documentElement.dataset.theme;
  if (elegido === 'light' || elegido === 'dark') return elegido;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const alternarTema = () => {
  const nuevo = temaActual() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nuevo;
  try {
    localStorage.setItem(CLAVE_TEMA, nuevo);
  } catch (e) {
    // Sin acceso a localStorage el cambio dura hasta recargar
  }
};

// Idioma: la elección manual guardada o, si no hay, el primero entre español e inglés
// en las preferencias del dispositivo. Si el dispositivo no tiene ninguno de los dos, inglés.
// (index.html repite esta lógica para poner <html lang> antes del primer pintado.)
const CLAVE_IDIOMA = 'idioma';
const IDIOMAS = ['es', 'en'];

export const idiomaInicial = () => {
  try {
    const elegido = localStorage.getItem(CLAVE_IDIOMA);
    if (IDIOMAS.includes(elegido)) return elegido;
  } catch (e) {
    // Sin localStorage se usa el idioma del dispositivo
  }
  const preferidos = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
  for (const codigo of preferidos) {
    const base = codigo.toLowerCase().slice(0, 2);
    if (IDIOMAS.includes(base)) return base;
  }
  return 'en';
};

export const guardarIdioma = (idioma) => {
  try {
    localStorage.setItem(CLAVE_IDIOMA, idioma);
  } catch (e) {
    // Sin acceso a localStorage el cambio dura hasta recargar
  }
};

export const prefiereMenosMovimiento = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
