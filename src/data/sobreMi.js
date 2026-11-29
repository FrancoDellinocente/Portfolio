// Contenido de la sección Sobre mí (Relato). Ver DESIGN.md, sección 16.
// Tono: primera persona, cercano pero serio. En español, neutro y sin voseo. No se mencionan los viajes.
// Idiomas: cada texto va con tx('español', 'english').
// Entre [[ ]] van las palabras clave de cada capítulo: se subrayan en rojo al encenderse.

import { tx } from '../i18n/idioma'

export const CAPITULOS = [
  {
    titulo: tx('Quién soy', 'Who I am'),
    texto: tx(
      'Me llamo Franco y desarrollo software desde [[Mendoza, Argentina]] para empresas de diferentes países. Descubrí mi pasión por [[programar]] en la secundaria, y en la universidad terminé de confirmar que era lo mío.',
      'My name is Franco, and I build software from [[Mendoza, Argentina]] for companies in different countries. I discovered my passion for [[programming]] in high school, and university confirmed it was the right path for me.',
    ),
  },
  {
    titulo: tx('Cómo pienso', 'How I think'),
    texto: tx(
      'Creo que [[los detalles]] dicen mucho: una interfaz cuidada muestra que detrás hubo intención, que no es un producto más. Me importa lo que pasa por dentro de algo tanto como lo que se ve por fuera, y disfruto pensar en quien va a usarlo: [[anticipar sus dudas]] desde la lógica y acompañarlo desde el diseño.',
      'I believe [[details]] say a lot: a carefully crafted interface shows there was intention behind it, that it isn’t just another product. I care as much about how something works on the inside as about how it looks on the outside, and I enjoy thinking about the person who will use it: [[anticipating their questions]] through logic and guiding them through design.',
    ),
  },
  {
    titulo: tx('En qué soy fuerte', 'My strengths'),
    texto: tx(
      'Si tuviera que elegir una palabra, sería [[constancia]]. Cuando algo se me mete en la cabeza, lo sigo hasta resolverlo: casi todo se logra con tiempo, energía y ganas. Y prefiero [[hacer las cosas bien]] antes que rápido.',
      'If I had to choose one word, it would be [[perseverance]]. When something gets into my head, I stick with it until it’s solved: almost anything can be achieved with time, energy and drive. And I’d rather [[do things right]] than fast.',
    ),
  },
  {
    titulo: tx('Cómo aprendo', 'How I learn'),
    texto: tx(
      'Aprendo investigando y [[haciendo pruebas]] hasta entender cómo funciona algo. Con la experiencia gané criterio para [[elegir el camino]]: antes de decidir, miro el requerimiento, las condiciones y hacia dónde va el proyecto, porque no todo necesita escalar igual. Lo próximo en mi lista: las aplicaciones móviles.',
      'I learn by researching and [[running experiments]] until I understand how something works. With experience I’ve gained the judgment to [[choose the right path]]: before deciding, I look at the requirements, the constraints and where the project is heading, because not everything needs to scale the same way. Next on my list: mobile apps.',
    ),
  },
  {
    titulo: tx('Fuera del código', 'Beyond code'),
    texto: tx(
      'Fuera de la pantalla, lo que más me gusta es el tiempo con [[la gente que quiero]]: familia, amigos y pareja, cocinando juntos o pasando la tarde con un mate y una buena conversación. Además voy al gimnasio, salgo a correr, [[pinto al óleo]] y leo literatura; el arte y el diseño me apasionan desde siempre.',
      'Away from the screen, what I enjoy most is time with [[the people I love]]: family, friends and my partner, cooking together or spending an afternoon sharing mate and a good conversation. I also go to the gym, run, [[paint in oils]] and read literature; art and design have always been a passion of mine.',
    ),
  },
  {
    titulo: tx('Lo que busco', 'What I’m looking for'),
    texto: tx(
      'Me gustan [[los retos]]. Me importa llegar al objetivo, pero también cómo se llega: con un plan claro y bien seguido. Busco sistemas complejos que crucen varias áreas y equipos donde, además de compañeros, haya amistad, porque creo que [[las buenas relaciones humanas]] traen mejores resultados.',
      'I enjoy [[challenges]]. Reaching the goal matters to me, but so does how you get there: with a clear plan, well followed through. I’m looking for complex systems that span several areas, and teams where, beyond being colleagues, there is friendship, because I believe [[good human relationships]] lead to better results.',
    ),
  },
]

// `diario`: lo que se usa todos los días (va en rojo); `otras`: lo que se conoce y se usa menos.
export const HABILIDADES = [
  {
    area: 'Frontend',
    diario: ['Angular', 'TypeScript', 'RxJS', 'Angular Material'],
    otras: ['FullCalendar', 'React', 'Vue'],
  },
  {
    area: 'Backend',
    diario: ['NestJS', 'MongoDB', 'Node.js', 'Express'],
    otras: [tx('Handlebars y Puppeteer', 'Handlebars & Puppeteer'), 'PHP', 'MySQL'],
  },
  {
    area: tx('Diseño UI/UX', 'UI/UX design'),
    diario: [tx('Sistemas de diseño', 'Design systems'), tx('HTML y CSS', 'HTML & CSS'), tx('Diseño responsive', 'Responsive design'), 'Git'],
    otras: [tx('Internacionalización', 'Internationalization')],
  },
]

export const APRENDIENDO = tx('desarrollo móvil', 'mobile development')
