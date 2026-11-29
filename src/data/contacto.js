// Contenido de la sección Contacto y del pie de página. Ver DESIGN.md, sección 17.
// En español, neutro y sin voseo. Idiomas: cada texto va con tx('español', 'english').

import { tx } from '../i18n/idioma'

// Estado que se muestra con el guión rojo arriba de los canales. Dejar en null para no mostrarlo.
export const ESTADO = tx('Abierto a nuevas propuestas', 'Open to new opportunities')

export const RESPUESTA = tx('Respondo en menos de 24 horas', 'I reply within 24 hours')

// Reemplazan al asunto libre: el elegido llega como `subject` a la plantilla de EmailJS,
// en el idioma en que se escribió el mensaje.
export const MOTIVOS = [
  tx('Propuesta laboral', 'Job offer'),
  tx('Proyecto freelance', 'Freelance project'),
  tx('Consulta', 'Question'),
  tx('Otro', 'Other'),
]

export const ENLACES = {
  linkedin: 'https://www.linkedin.com/in/franco-dellinocente-87008122a/',
  github: 'https://github.com/FrancoDellinocente',
}

// Currículum en PDF, uno por idioma, servido desde public/cv. Se descarga en el idioma activo del sitio.
// `archivo` es el nombre con el que se guarda al descargarlo.
export const CURRICULUM = {
  url: tx(
    `${import.meta.env.BASE_URL}cv/franco-dellinocente-cv-es.pdf`,
    `${import.meta.env.BASE_URL}cv/franco-dellinocente-cv-en.pdf`,
  ),
  archivo: tx('Franco Dellinocente CV.pdf', 'Franco Dellinocente Resume.pdf'),
}
