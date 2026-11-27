import { tx } from '../../i18n/idioma';

// Secciones a las que llevan el menú en la F del inicio y el menú superior.
// Son tres, una por línea de la F: Proyectos (larga), Sobre mí (media) y Contacto (corta).
// `id` es el id del contenedor de cada sección; `offset` compensa el menú fijo.
// Los nombres se traducen con useTraducido(SECCIONES).
const SECCIONES = [
  { id: 'proyectoRef', nombre: tx('Proyectos', 'Projects'), offset: 0 },
  { id: 'sobreMiRef', nombre: tx('Sobre mí', 'About me'), offset: 0 },
  { id: 'contactameRef', nombre: tx('Contacto', 'Contact'), offset: 0 },
];

export const DURACION_SCROLL = 500;

export const CONTACTO = SECCIONES.find((seccion) => seccion.id === 'contactameRef');

export default SECCIONES;
