// Contenido de la sección Proyectos y de las páginas de caso (#/proyectos/:id).
//
// Idiomas: cada texto va con tx('español', 'english'); los componentes lo reciben ya traducido.
// Si falta algún texto, se marca con pendiente('...') (importarlo de '../utils/pendiente')
// y se ve en el sitio como un recuadro punteado. Hoy no queda nada pendiente.
// Las imágenes o videos sin definir van en `null` y se muestran como un recuadro de reserva;
// para agregarlos: imagen('ruta', texto alternativo) o video('ruta', 'portada', descripción).
// Las rutas son relativas a /public.
//
// Textos: un string, un pendiente(...) o una lista que mezcle los dos (se unen con un espacio).
// Las capturas y videos de Manax están en public/manax. Se generaron con la carpeta local
// manax-showcase (con datos inventados), que no se sube al repositorio.

import { tx } from '../i18n/idioma'

const ruta = (archivo) => `${import.meta.env.BASE_URL}${archivo}`
const imagen = (archivo, alt) => ({ tipo: 'imagen', src: ruta(archivo), alt })
const video = (archivo, portada, alt) => ({ tipo: 'video', src: ruta(archivo), poster: ruta(portada), alt })

export const TRABAJOS = [
  {
    id: 'manax',
    nombre: 'Manax',
    logo: 'manax', // ver LogoEmpresa.jsx
    estado: tx('Trabajo actual', 'Current job'),
    actual: true,
    periodo: tx('Desde octubre 2024', 'Since October 2024'),
    empresa: tx('Empresa española', 'Spanish company'),
    rol: tx('Desarrollador full stack', 'Full stack developer'),
    resumen: tx(
      'SaaS multiempresa para compañías de servicios técnicos: agenda de tareas, personal, ausencias, fichajes, presupuestos y facturación. Autoría de más de la mitad del código del frontend, participación en casi todos los módulos del panel y, desde 2025, desarrollo en el backend.',
      'Multi-tenant SaaS for field service companies: task scheduling, staff, absences, time tracking, quotes and invoicing. Author of more than half of the frontend code, involved in almost every module of the admin panel and, since 2025, developing on the backend.',
    ),
    areas: ['Frontend', 'Backend', tx('Diseño UI/UX', 'UI/UX design')],
    enlaces: [{ nombre: tx('LinkedIn de Manax', 'Manax on LinkedIn'), url: 'https://www.linkedin.com/company/man-ax/' }],
    // En la sección Proyectos se ve recortada al modal (x, y: punto de interés; zoom: cuánto se acerca).
    // Al tocarla, el visor la muestra entera.
    media: {
      ...imagen(
        'manax/capturas/conflictos-reemplazar.png',
        tx(
          'Modal para resolver un conflicto de agenda reemplazando a un trabajador, con la disponibilidad de cada candidato.',
          'Modal for resolving a scheduling conflict by replacing a worker, showing each candidate’s availability.',
        ),
      ),
      recorte: { x: '50%', y: '50%', zoom: 1.3 },
    },
    // Página de caso (#/proyectos/manax), diseño "Vitrina": portada con el logo, tres cifras,
    // módulos en filas (imagen o video grande + texto corto), otras áreas y tecnologías.
    caso: {
      bajada: tx(
        'SaaS de gestión para empresas de servicios técnicos. Desarrollo full stack con foco en el frontend y en el diseño del producto.',
        'Management SaaS for field service companies. Full stack development with a focus on the frontend and product design.',
      ),
      cifras: [
        { valor: tx('+1.200', '1,200+'), texto: tx('commits aportados de los 2.100 del frontend', 'commits contributed out of the frontend’s 2,100') },
        { valor: '48', texto: tx('pantallas de listado rediseñadas', 'list screens redesigned') },
        { valor: tx('100 %', '100%'), texto: tx('del panel traducido', 'of the panel translated') },
      ],
      // En orden de importancia
      modulos: [
        {
          titulo: tx('Resolución de conflictos de agenda', 'Scheduling conflict resolution'),
          bajada: tx(
            'Detecta las tareas que chocan con un festivo, una ausencia u otra tarea, y guía cómo resolver cada una.',
            'Detects tasks that clash with a holiday, an absence or another task, and guides how to resolve each one.',
          ),
          aportes: [
            tx(
              'Diseño del listado de conflictos y del modal que guía la resolución paso a paso.',
              'Design of the conflict list and of the modal that guides the resolution step by step.',
            ),
            tx(
              'Cuatro salidas para cada conflicto: desvincular al trabajador, reemplazarlo, reprogramar la tarea o eliminarla.',
              'Four ways out of each conflict: unassign the worker, replace them, reschedule the task or delete it.',
            ),
            tx(
              'Detección en el backend de los conflictos por festivos y por ausencias por horas.',
              'Backend detection of conflicts caused by holidays and by hourly absences.',
            ),
          ],
          resultado: tx(
            'Antes de guardar, el modal resume en una frase lo que va a pasar.',
            'Before saving, the modal sums up in one sentence what is about to happen.',
          ),
          problema: tx(
            'Una tarea puede quedar en conflicto por un festivo, por una ausencia (por días o por horas), por un trabajador con dos tareas a la vez o por caer en sábado o domingo.',
            'A task can end up in conflict because of a holiday, an absence (full days or hours), a worker with two tasks at once, or because it falls on a Saturday or Sunday.',
          ),
          media: video(
            'manax/videos/conflictos-de-agenda.webm',
            'manax/capturas/conflictos-listado.png',
            tx(
              'Video del listado de conflictos de agenda y del modal que guía su resolución.',
              'Video of the scheduling conflict list and of the modal that guides their resolution.',
            ),
          ),
          galeria: [
            imagen('manax/capturas/conflictos-listado.png', tx(
              'Listado de conflictos de agenda con su tipo, tarea, rango, trabajador y estado.',
              'List of scheduling conflicts with their type, task, time range, worker and status.',
            )),
            imagen('manax/capturas/conflictos-reemplazar.png', tx(
              'Resolver un conflicto reemplazando al trabajador por otro disponible.',
              'Resolving a conflict by replacing the worker with another available one.',
            )),
            imagen('manax/capturas/conflictos-reprogramar.png', tx(
              'Resolver un conflicto reprogramando la tarea.',
              'Resolving a conflict by rescheduling the task.',
            )),
            imagen('manax/capturas/conflictos-superposicion.png', tx(
              'Conflicto por un trabajador con dos tareas a la vez.',
              'Conflict caused by a worker with two tasks at the same time.',
            )),
          ],
          ilustracion: 'agenda',
        },
        {
          titulo: tx('Disponibilidad horaria del personal', 'Staff availability'),
          bajada: tx(
            'Al asignar una tarea, muestra quién puede cubrirla y por qué.',
            'When assigning a task, shows who can cover it and why.',
          ),
          aportes: [
            tx(
              'Horario semanal de cada trabajador, que se pinta arrastrando sobre una grilla de cuartos de hora.',
              'A weekly schedule for each worker, painted by dragging over a grid of quarter hours.',
            ),
            tx(
              'Al asignar personal, cada nombre indica si cubre la tarea: disponible, parcial, no disponible o sin horario.',
              'When assigning staff, each name shows whether they can cover the task: available, partial, unavailable or no schedule.',
            ),
            tx(
              'Desarrollo completo del módulo: la API de disponibilidad en NestJS y los componentes del frontend.',
              'End-to-end development of the module: the availability API in NestJS and the frontend components.',
            ),
          ],
          resultado: tx(
            'La misma pieza se reutiliza al reemplazar a un trabajador desde un conflicto.',
            'The same component is reused when replacing a worker from a conflict.',
          ),
          problema: tx(
            'Al asignar personal a una tarea hay que saber quién está libre en ese horario.',
            'When assigning staff to a task, you need to know who is free at that time.',
          ),
          media: video(
            'manax/videos/disponibilidad-horaria.webm',
            'manax/capturas/disponibilidad-horario-semanal.png',
            tx(
              'Video del horario semanal de un trabajador y de la disponibilidad al asignar una tarea.',
              'Video of a worker’s weekly schedule and of availability when assigning a task.',
            ),
          ),
          galeria: [
            imagen('manax/capturas/disponibilidad-horario-semanal.png', tx(
              'Horario semanal de un trabajador pintado sobre la grilla.',
              'A worker’s weekly schedule painted on the grid.',
            )),
            imagen('manax/capturas/disponibilidad-ficha-parcial.png', tx(
              'Ficha del día de un trabajador con disponibilidad parcial.',
              'Day card of a worker with partial availability.',
            )),
            imagen('manax/capturas/disponibilidad-ficha-ausencia.png', tx(
              'Ficha del día de un trabajador con una ausencia.',
              'Day card of a worker with an absence.',
            )),
            imagen('manax/capturas/disponibilidad-ficha-fuera-de-horario.png', tx(
              'Ficha del día de un trabajador fuera de su horario.',
              'Day card of a worker outside their working hours.',
            )),
          ],
        },
        {
          titulo: tx('Editor de diseño de documentos', 'Document design editor'),
          bajada: tx(
            'Cada empresa personaliza sus facturas y presupuestos y ve el resultado en vivo.',
            'Each company customizes its invoices and quotes and sees the result live.',
          ),
          aportes: [
            tx(
              'Editor de colores, tipografía, logotipo y disposición de bloques, con vista previa en vivo sobre una hoja A4.',
              'Editor for colors, typography, logo and block layout, with a live preview on an A4 sheet.',
            ),
            tx(
              'La vista previa usa la misma plantilla Handlebars que genera el PDF en el servidor.',
              'The preview uses the same Handlebars template that generates the PDF on the server.',
            ),
            tx(
              'Configuración que se copia de un documento a otro, y PDF de prueba generado con Puppeteer.',
              'Settings that can be copied from one document to another, and a test PDF generated with Puppeteer.',
            ),
          ],
          resultado: tx(
            'Lo que se ve en la vista previa es exactamente lo que se imprime.',
            'What you see in the preview is exactly what gets printed.',
          ),
          problema: tx(
            'Cada empresa necesita su factura, presupuesto, albarán y parte de trabajo con su propia imagen.',
            'Each company needs its invoice, quote, delivery note and work report with its own branding.',
          ),
          media: video(
            'manax/videos/diseno-de-documentos.webm',
            'manax/capturas/documentos-personalizada.png',
            tx(
              'Video del editor de diseño de documentos cambiando la plantilla y los colores de una factura.',
              'Video of the document design editor changing an invoice’s template and colors.',
            ),
          ),
          galeria: [
            imagen('manax/capturas/documentos-personalizada.png', tx(
              'Factura con la plantilla Moderna y colores personalizados.',
              'Invoice with the “Moderna” template and custom colors.',
            )),
            imagen('manax/capturas/documentos-moderna.png', tx(
              'Factura con la plantilla Moderna.',
              'Invoice with the “Moderna” template.',
            )),
            imagen('manax/capturas/documentos-clasica-bloqueada.png', tx(
              'Factura con la plantilla Clásica, con opciones bloqueadas.',
              'Invoice with the “Clásica” template, with locked options.',
            )),
            imagen('manax/capturas/documentos-copiar-pegar.png', tx(
              'Copiar la configuración de un documento y pegarla en otro.',
              'Copying a document’s settings and pasting them into another.',
            )),
          ],
          ilustracion: 'plantilla',
        },
      ],
      otrasAreas: [
        {
          titulo: tx('Sistema de diseño', 'Design system'),
          texto: tx(
            'Creación de la guía de diseño del panel y su aplicación en todo el sistema: espaciados, tipografía, botones, formularios, modales, listados, estados y avisos de guardado.',
            'Creation of the panel’s design guide and its rollout across the whole system: spacing, typography, buttons, forms, modals, lists, states and save notices.',
          ),
        },
        {
          titulo: tx('Tareas', 'Tasks'),
          texto: tx(
            'Modal de tarea, vistas de lista, de estados y de calendario, tareas recurrentes, checklists y sustitución de trabajadores.',
            'Task modal, list, status and calendar views, recurring tasks, checklists and worker substitution.',
          ),
        },
        {
          titulo: tx('Facturación', 'Invoicing'),
          texto: tx(
            'Facturas, rectificativas, borradores, envío por correo y remesas SEPA.',
            'Invoices, corrective invoices, drafts, email delivery and SEPA direct debit batches.',
          ),
        },
        {
          titulo: tx('Ausencias y cupos', 'Absences and allowances'),
          texto: tx(
            'Ausencias por días y por horas, cupos anuales y autorizaciones con firma.',
            'Absences by days and by hours, annual allowances and signed approvals.',
          ),
        },
        {
          titulo: tx('Panel de inicio', 'Dashboard'),
          texto: tx(
            'Indicadores de caja, margen, morosos y carga del equipo, con sus endpoints en el backend.',
            'Cash, margin, overdue payments and team workload indicators, with their backend endpoints.',
          ),
        },
        {
          titulo: tx('Y además', 'And also'),
          texto: tx(
            'Gastos, fichajes, proyectos, contratos, materiales, proveedores y clientes.',
            'Expenses, time tracking, projects, contracts, materials, suppliers and clients.',
          ),
        },
      ],
      tecnologias: [
        { area: 'Frontend', items: ['Angular 19', 'Angular Material', 'RxJS', 'FullCalendar'] },
        { area: 'Backend', items: ['NestJS', 'MongoDB', 'Handlebars', 'Puppeteer'] },
      ],
    },
  },
  {
    id: 'pronet',
    nombre: 'Pronet OL',
    logo: 'pronet',
    // Trabajos eventuales, por proyecto: no es el trabajo actual, pero sigue activo
    estado: tx('Trabajo por proyecto', 'Project-based work'),
    actual: false,
    periodo: tx('Desde 2024', 'Since 2024'),
    empresa: tx('Estudio de Mendoza', 'Studio in Mendoza'),
    rol: tx('Desarrollador frontend', 'Frontend developer'),
    resumen: tx(
      'Trabajos por proyecto para un estudio de desarrollo web: mantenimiento de sitios en producción y diseño de páginas web, landing pages y aplicaciones web a medida.',
      'Project-based work for a web development studio: maintaining live websites and designing web pages, landing pages and custom web applications.',
    ),
    areas: ['Frontend'],
    enlaces: [{ nombre: tx('LinkedIn de Pronet OL', 'Pronet OL on LinkedIn'), url: 'https://www.linkedin.com/company/estudio-pronet/' }],
    // Sin módulos destacados: la mayoría de los sitios no son propios, solo se mantuvieron.
    // En su lugar va "trabajo": un párrafo del día a día, los tipos de trabajo y los rubros de los clientes.
    caso: {
      bajada: tx(
        'Mantenimiento y diseño de páginas web, landing pages y aplicaciones web a medida, en trabajos por proyecto.',
        'Maintenance and design of web pages, landing pages and custom web applications, on a project basis.',
      ),
      cifras: [],
      trabajo: {
        antetitulo: tx('Por proyecto', 'Project-based'),
        titulo: tx('El trabajo del día a día', 'Day-to-day work'),
        intro: tx(
          'El trabajo en Pronet OL gira alrededor de unos 15 sitios que ya están en producción. Cerca de la mitad del tiempo se dedica a mantenerlos en pie: volver a poner en línea sitios caídos por errores de PHP o por partes que quedaron desactualizadas, y actualizar sus tecnologías para que sigan funcionando. La otra mitad es diseño y mejora: adaptar a celular lo que no se veía bien, reparar formularios que dejaron de enviar, renovar la apariencia de páginas existentes y sumar páginas o secciones nuevas dentro de sitios que ya estaban hechos.',
          'Work at Pronet OL revolves around some 15 websites that are already live. About half of the time goes into keeping them running: bringing back sites that went down because of PHP errors or outdated parts, and updating their technologies so they keep working. The other half is design and improvement: adapting to mobile what didn’t display well, fixing forms that stopped sending, refreshing the look of existing pages and adding new pages or sections to sites that were already built.',
        ),
        tipos: [
          {
            titulo: tx('Mantenimiento', 'Maintenance'),
            texto: tx(
              'Sitios caídos por errores de PHP o por dependencias desactualizadas, de vuelta en línea, y actualización de sus tecnologías.',
              'Sites brought back online after PHP errors or outdated dependencies, and updates to their technologies.',
            ),
          },
          {
            titulo: tx('Diseño y mejoras', 'Design and improvements'),
            texto: tx(
              'Ajustes responsive, formularios que no enviaban, cambios de apariencia y páginas o secciones nuevas dentro de sitios existentes.',
              'Responsive fixes, forms that weren’t sending, visual refreshes and new pages or sections within existing sites.',
            ),
          },
          {
            titulo: tx('Aplicaciones en Angular', 'Angular applications'),
            texto: tx(
              'Sistema hecho desde cero para SOEVA, el sindicato de trabajadores vitivinícolas: registro de afiliados y cuponera de beneficios y promociones. A cargo del diseño del panel: altas, bajas y modificaciones, carga de datos y visualización.',
              'A system built from scratch for SOEVA, the wine industry workers’ union: member registration and a coupon book of benefits and promotions. In charge of the admin panel design: creating, editing and removing records, data entry and visualization.',
            ),
          },
        ],
        clientes: tx(
          'Clientes de rubros variados: empresas de materiales de construcción, gremios, comercios y empresas de turismo.',
          'Clients from a range of industries: construction materials companies, unions, retailers and tourism companies.',
        ),
      },
      modulos: [],
      otrasAreas: [],
      tecnologias: [{ area: tx('Tecnologías', 'Technologies'), items: ['PHP', 'Angular', 'HTML', 'CSS', 'JavaScript'] }],
    },
  },
]

// Proyectos a destacar. Formato igual a PROYECTOS_ESTUDIO; `sitio` y `codigo` son opcionales.
export const PROYECTOS_PROPIOS = [
  {
    nombre: 'Soeva',
    descripcion: tx(
      'Sistema para el sindicato de trabajadores vitivinícolas de Mendoza: registro de afiliados y cuponera de beneficios. Diseño del panel de administración.',
      'System for the wine industry workers’ union in Mendoza: member registration and a benefits coupon book. Design of the admin panel.',
    ),
    tecnologias: ['Angular'],
    sitio: 'https://soeva-frontend-dev.web.app/site/login',
  },
]

export const PROYECTOS_ESTUDIO = [
  {
    nombre: 'The Met Explorer',
    descripcion: tx(
      'Busca e inspecciona obras consultando la API de The Met.',
      'Search and browse artworks using The Met’s API.',
    ),
    tecnologias: ['Vue 3', 'TypeScript'],
    sitio: 'https://francodellinocente.github.io/The_Met_Art_Explorer/#/',
    codigo: 'https://github.com/FrancoDellinocente/The_Met_Art_Explorer',
  },
  {
    nombre: 'Gabrielle Ricciardi',
    descripcion: tx(
      'Landing de una bodega ficticia, con imágenes y textos generados por IA.',
      'Landing page for a fictional winery, with AI-generated images and copy.',
    ),
    tecnologias: ['React', 'CSS'],
    sitio: 'https://gabrielle-ricciardi-wv3q.vercel.app/',
    codigo: 'https://github.com/FrancoDellinocente/Gabrielle-Ricciardi',
  },
  {
    nombre: tx('Portfolio anterior', 'Previous portfolio'),
    descripcion: tx(
      'La primera versión de este sitio, con metodología BEM.',
      'The first version of this site, built with the BEM methodology.',
    ),
    tecnologias: ['React', 'CSS'],
    sitio: 'https://francodellinocente.github.io/Portfolio/',
    codigo: 'https://github.com/FrancoDellinocente/Portfolio',
  },
]
