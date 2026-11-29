/* eslint-disable react/prop-types */
import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import './Proyectos.css'
import { TRABAJOS, PROYECTOS_PROPIOS, PROYECTOS_ESTUDIO } from '../../data/proyectos'
import Pendiente, { Texto, Media, Pills, Enlace } from '../Contenido/Contenido'
import { useVisor } from '../Visor/Visor'
import LogoEmpresa from '../LogoEmpresa/LogoEmpresa'
import { useIdioma, useTraducido } from '../../i18n/idioma'

// Largo de la línea de cada trabajo en el índice: decreciente, como la F
const LARGOS_TRABAJO = ['88%', '58%', '44%', '34%']
const ID_PROYECTOS = 'proyectos'

const TEXTOS = {
  es: {
    verCaso: 'Ver el caso completo',
    mediaTrabajo: (nombre) => `la imagen o el video de ${nombre}`,
    sitio: 'Sitio',
    codigo: 'Código',
    propios: 'Proyectos propios',
    propiosMeta: 'Proyectos a destacar.',
    pendientePropios: 'Proyectos propios a destacar: descripción, tecnologías y links',
    estudio: 'Proyectos estudiantiles',
    estudioMeta: 'Proyectos realizados durante su etapa de estudiante.',
    antetitulo: 'Experiencia y proyectos',
    titulo: 'Proyectos',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    proyectosMeta: 'Destacados y estudiantiles',
  },
  en: {
    verCaso: 'See the full case study',
    mediaTrabajo: (nombre) => `the image or video of ${nombre}`,
    sitio: 'Site',
    codigo: 'Code',
    propios: 'Personal projects',
    propiosMeta: 'Projects worth highlighting.',
    pendientePropios: 'Personal projects to highlight: description, technologies and links',
    estudio: 'Student projects',
    estudioMeta: 'Projects from his student years.',
    antetitulo: 'Experience and projects',
    titulo: 'Projects',
    experiencia: 'Experience',
    proyectos: 'Projects',
    proyectosMeta: 'Featured and student work',
  },
}

// La D como contenedor abierto: dos horizontales largas y dos cortas a la derecha
const LineasD = () => (
  <>
    {['arriba', 'abajo', 'corta-1', 'corta-2'].map((parte) => (
      <span key={parte} className={`proyectos__d proyectos__d--${parte}`} aria-hidden="true" />
    ))}
  </>
)

const PanelTrabajo = ({ trabajo, abrirVisor, t }) => (
  <div className="proyectos__dbox">
    <LineasD />
    <div className={`proyectos__destacado ${'media' in trabajo ? '' : 'proyectos__destacado--solo-texto'}`}>
      <div className="proyectos__texto">
        <p>
          <span className={`estado ${trabajo.actual ? 'estado--actual' : ''}`}>{trabajo.estado}</span>
          <span className="proyectos__meta"> · <Texto valor={trabajo.periodo} /></span>
        </p>
        <div className="proyectos__marca">
          <LogoEmpresa logo={trabajo.logo} className="logo-empresa" />
          <h3 className="proyectos__empresa">{trabajo.nombre}</h3>
        </div>
        <p className="proyectos__meta"><Texto valor={trabajo.rol} /> · {trabajo.empresa}</p>
        <p className="proyectos__resumen"><Texto valor={trabajo.resumen} /></p>
        <Pills items={trabajo.areas} />
        <div className="proyectos__acciones">
          <Link className="boton" to={`/proyectos/${trabajo.id}`}>
            {t.verCaso} <span aria-hidden="true">→</span>
          </Link>
          {trabajo.enlaces.map((enlace) => <Enlace key={enlace.nombre} enlace={enlace} />)}
        </div>
      </div>
      {'media' in trabajo && (
        <Media
          media={trabajo.media}
          descripcion={t.mediaTrabajo(trabajo.nombre)}
          className="proyectos__media"
          alAbrir={() => abrirVisor([trabajo.media])}
        />
      )}
    </div>
  </div>
)

const ListaProyectos = ({ proyectos, t }) => (
  <ul className="proyectos__lista">
    {proyectos.map((proyecto) => (
      <li key={proyecto.nombre} className="proyectos__item">
        <h5 className="proyectos__item-nombre">{proyecto.nombre}</h5>
        <div className="proyectos__item-enlaces">
          {proyecto.sitio && <a className="enlace-linea" href={proyecto.sitio} target="_blank" rel="noreferrer">{t.sitio}</a>}
          {proyecto.codigo && <a className="enlace-linea" href={proyecto.codigo} target="_blank" rel="noreferrer">{t.codigo}</a>}
        </div>
        <p className="proyectos__item-descripcion">
          <Texto valor={proyecto.descripcion} />{' '}
          {proyecto.tecnologias.map((tecnologia, i) => (
            <Fragment key={i}>{i > 0 && ' · '}<Texto valor={tecnologia} /></Fragment>
          ))}.
        </p>
      </li>
    ))}
  </ul>
)

const PanelProyectos = ({ t, propios, estudio }) => (
  <div className="proyectos__dbox">
    <LineasD />
    <div className="proyectos__subgrupos">
      <div className="proyectos__subgrupo">
        <h4 className="proyectos__subtitulo">{t.propios}</h4>
        <p className="proyectos__meta">{t.propiosMeta}</p>
        {propios.length > 0
          ? <ListaProyectos proyectos={propios} t={t} />
          : <Pendiente>{t.pendientePropios}</Pendiente>}
      </div>
      <div className="proyectos__subgrupo">
        <h4 className="proyectos__subtitulo">{t.estudio}</h4>
        <p className="proyectos__meta">{t.estudioMeta}</p>
        <ListaProyectos proyectos={estudio} t={t} />
      </div>
    </div>
  </div>
)

// Pestaña del índice. Los trabajos llevan nombre grande y línea gruesa; Proyectos, línea fina.
const Pestana = ({ id, nombre, meta, tipo, largo, actual, elegido, onElegir }) => (
  <button
    type="button"
    role="tab"
    id={`pestana-${id}`}
    aria-selected={elegido === id}
    aria-controls="proyectos-panel"
    className={`proyectos__pestana proyectos__pestana--${tipo} ${actual ? 'proyectos__pestana--actual' : ''}`}
    style={{ '--largo': largo }}
    onClick={() => onElegir(id)}
  >
    <span className="proyectos__pestana-nombre">{nombre}</span>
    <span className="proyectos__pestana-meta">{meta}</span>
    <span className="proyectos__pestana-linea" aria-hidden="true" />
  </button>
)

// Sección Proyectos: índice (Experiencia y Proyectos) y un panel con el elegido. Ver DESIGN.md.
const Proyectos = () => {
  const [elegido, setElegido] = useState(TRABAJOS[0].id)
  // La animación de cambio solo corre cuando se elige otra pestaña, no al cargar la página
  const [cambio, setCambio] = useState(false)
  const abrirVisor = useVisor()
  const t = TEXTOS[useIdioma().idioma]
  const trabajos = useTraducido(TRABAJOS)
  const propios = useTraducido(PROYECTOS_PROPIOS)
  const estudio = useTraducido(PROYECTOS_ESTUDIO)
  const trabajo = trabajos.find((item) => item.id === elegido)

  const elegir = (id) => {
    if (id === elegido) return
    setCambio(true)
    setElegido(id)
  }

  return (
    <section className="proyectos" id="proyectoRef">
      <div className="proyectos__cabecera">
        <p className="proyectos__antetitulo">{t.antetitulo}</p>
        <h2 className="proyectos__titulo">{t.titulo}</h2>
      </div>

      <div className="proyectos__contenido">
        <div className="proyectos__indice" role="tablist" aria-label={t.titulo}>
          <div className="proyectos__grupo">
            <span className="proyectos__grupo-nombre">{t.experiencia}</span>
            <div className="proyectos__pestanas">
              {trabajos.map((item, i) => (
                <Pestana
                  key={item.id}
                  id={item.id}
                  nombre={item.nombre}
                  meta={<>{item.estado} · <Texto valor={item.periodo} /></>}
                  tipo="trabajo"
                  largo={LARGOS_TRABAJO[i]}
                  actual={item.actual}
                  elegido={elegido}
                  onElegir={elegir}
                />
              ))}
            </div>
          </div>
          <div className="proyectos__grupo">
            <span className="proyectos__grupo-nombre">{t.proyectos}</span>
            <div className="proyectos__pestanas">
              <Pestana
                id={ID_PROYECTOS}
                nombre={t.proyectos}
                meta={t.proyectosMeta}
                tipo="proyecto"
                largo="40%"
                elegido={elegido}
                onElegir={elegir}
              />
            </div>
          </div>
        </div>

        {/* La key vuelve a montar el panel en cada cambio para que la D se redibuje */}
        <div
          key={elegido}
          className={`proyectos__panel ${cambio ? 'proyectos__panel--cambio' : ''}`}
          id="proyectos-panel"
          role="tabpanel"
          aria-labelledby={`pestana-${elegido}`}
        >
          {elegido === ID_PROYECTOS
            ? <PanelProyectos t={t} propios={propios} estudio={estudio} />
            : <PanelTrabajo trabajo={trabajo} abrirVisor={abrirVisor} t={t} />}
        </div>
      </div>
    </section>
  )
}

export default Proyectos
