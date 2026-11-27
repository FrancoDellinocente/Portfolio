/* eslint-disable react/prop-types */
import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import './Caso.css'
import { TRABAJOS } from '../../data/proyectos'
import LogoPortfolio from '../../assets/LogoPortfolio'
import BotonTema from '../BotonTema/BotonTema'
import BotonIdioma from '../BotonIdioma/BotonIdioma'
import { useIdioma, useTraducido } from '../../i18n/idioma'
import Footer from '../Footer/Footer'
import { Texto, Media, Pills, Enlace, Galeria } from '../Contenido/Contenido'
import IlustracionPlantilla from './IlustracionPlantilla'
import IlustracionAgenda from './IlustracionAgenda'
import { useVisor } from '../Visor/Visor'
import LogoEmpresa, { Logotipo, tieneLogotipo } from '../LogoEmpresa/LogoEmpresa'

const ILUSTRACIONES = { plantilla: IlustracionPlantilla, agenda: IlustracionAgenda }
// Volver a la home y bajar hasta la sección Proyectos
const VOLVER = { pathname: '/' }
const ESTADO_VOLVER = { irA: 'proyectoRef' }

const esPieza = (media) => media?.tipo === 'imagen' || media?.tipo === 'video'

const TEXTOS = {
  es: {
    inicio: 'Ir al inicio',
    volver: '← Proyectos',
    problema: 'El problema que resolvía',
    mediaModulo: 'una captura o un video del módulo',
    mediaPortada: (nombre) => `una imagen o un video de ${nombre}`,
    orgullo: 'Lo que más me enorgullece',
    destacados: 'Módulos destacados',
    ademas: 'Además',
    otras: 'Otras áreas del panel',
    tecnologias: 'Tecnologías',
    siguiente: 'Siguiente caso',
  },
  en: {
    inicio: 'Go to home',
    volver: '← Projects',
    problema: 'The problem it solved',
    mediaModulo: 'a screenshot or video of the module',
    mediaPortada: (nombre) => `an image or video of ${nombre}`,
    orgullo: 'What I’m proudest of',
    destacados: 'Featured modules',
    ademas: 'Also',
    otras: 'Other areas of the panel',
    tecnologias: 'Technologies',
    siguiente: 'Next case',
  },
}

const Lista = ({ items }) => (
  <ul className="caso__lista">
    {items.map((item, i) => <li key={i}><Texto valor={item} /></li>)}
  </ul>
)

// Cada módulo es una fila: imagen o video grande de un lado y poco texto del otro.
// Las filas alternan de lado. El problema que resolvía queda plegado.
const Modulo = ({ modulo, t }) => {
  const abrirVisor = useVisor()
  const Ilustracion = ILUSTRACIONES[modulo.ilustracion]
  // El visor recorre el video o la imagen principal y después la galería
  const conPrincipal = esPieza(modulo.media)
  const piezas = [...(conPrincipal ? [modulo.media] : []), ...(modulo.galeria ?? [])]

  return (
    <article className="caso__modulo">
      <div className="caso__modulo-medios">
        {modulo.media || !Ilustracion
          ? <Media media={modulo.media} descripcion={t.mediaModulo} alAbrir={() => abrirVisor(piezas, 0)} />
          : <Ilustracion />}
        {modulo.galeria?.length > 0 && (
          <Galeria imagenes={modulo.galeria} alAbrir={(i) => abrirVisor(piezas, i + (conPrincipal ? 1 : 0))} />
        )}
      </div>
      <div className="caso__modulo-texto">
        <h3><Texto valor={modulo.titulo} /></h3>
        <p className="caso__modulo-bajada"><Texto valor={modulo.bajada} /></p>
        <Lista items={modulo.aportes} />
        <p className="caso__resultado"><Texto valor={modulo.resultado} /></p>
        {modulo.problema && (
          <details className="caso__problema">
            <summary>{t.problema}</summary>
            <p><Texto valor={modulo.problema} /></p>
          </details>
        )}
      </div>
    </article>
  )
}

// Página de caso de cada trabajo (#/proyectos/:id), diseño "Vitrina": se entiende de un vistazo
// (portada, cifras, módulos con imagen) y el detalle queda a un clic. Ver DESIGN.md.
const Caso = () => {
  const { id } = useParams()
  const t = TEXTOS[useIdioma().idioma]
  const trabajos = useTraducido(TRABAJOS)
  const indice = trabajos.findIndex((trabajo) => trabajo.id === id)
  const trabajo = trabajos[indice]
  const abrirVisor = useVisor()

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!trabajo) return
    document.title = `${trabajo.nombre} · Franco Dellinocente`
    return () => { document.title = 'Franco Dellinocente' }
  }, [trabajo])

  if (!trabajo) return <Navigate to="/" replace />

  const { caso } = trabajo
  const siguiente = trabajos[(indice + 1) % trabajos.length]

  return (
    <>
      <header className="caso-barra">
        <Link className="caso-barra__logo" to="/" aria-label={t.inicio}>
          <LogoPortfolio grosor={3.4} animado={false} giro={15000} />
        </Link>
        <Link className="caso-barra__volver" to={VOLVER} state={ESTADO_VOLVER}>{t.volver}</Link>
        <BotonIdioma className="caso-barra__idioma" />
        <BotonTema className="caso-barra__tema" />
      </header>

      <main className="caso">
        {/* A la derecha va lo principal de la página: el logo de la empresa, como imagen cuadrada.
            Si el caso trae `portada` (imagen o video), se usa eso en su lugar. */}
        <header className={`caso__portada ${'portada' in caso || trabajo.logo ? '' : 'caso__portada--sin-medio'}`}>
          <div className="caso__portada-texto">
            <span className={`estado ${trabajo.actual ? 'estado--actual' : ''}`}>{trabajo.estado}</span>
            {/* Con logotipo, el título se escribe con la tipografía real de la empresa (en trazos) */}
            {tieneLogotipo(trabajo.logo) ? (
              <h1 className={`caso__titulo caso__titulo--logotipo caso__titulo--${trabajo.logo}`}>
                <span className="sr-only">{trabajo.nombre}</span>
                <Logotipo logo={trabajo.logo} />
              </h1>
            ) : (
              <h1 className="caso__titulo" style={{ '--letras': trabajo.nombre.length }}>{trabajo.nombre}</h1>
            )}
            <span className="caso__marca" aria-hidden="true" />
            <p className="caso__bajada"><Texto valor={caso.bajada} /></p>
            <p className="caso__meta">
              <b><Texto valor={trabajo.rol} /></b>
              <span><Texto valor={trabajo.periodo} /></span>
              <span>{trabajo.empresa}</span>
            </p>
            <Pills items={trabajo.areas} />
            <div className="caso__enlaces">
              {trabajo.enlaces.map((enlace) => <Enlace key={enlace.nombre} enlace={enlace} />)}
            </div>
          </div>
          {'portada' in caso ? (
            <div className="caso__portada-medio">
              <Media
                media={caso.portada}
                descripcion={t.mediaPortada(trabajo.nombre)}
                alAbrir={() => abrirVisor([caso.portada])}
              />
            </div>
          ) : trabajo.logo && (
            <div className="caso__portada-medio caso__portada-logo">
              <LogoEmpresa logo={trabajo.logo} nombre={trabajo.nombre} className="caso__logo" />
            </div>
          )}
        </header>

        {caso.cifras.length > 0 && (
          <ul className="caso__cifras">
            {caso.cifras.map((cifra) => (
              <li key={cifra.texto} className="caso__cifra">
                <span className="caso__cifra-valor">{cifra.valor}</span>
                <span className="caso__cifra-texto"><Texto valor={cifra.texto} /></span>
              </li>
            ))}
          </ul>
        )}

        {/* Trabajos por proyecto (Pronet OL): el día a día en un párrafo, los tipos de trabajo y los clientes */}
        {caso.trabajo && (
          <section className="caso__seccion" aria-labelledby="caso-trabajo">
            <div className="caso__seccion-titulo">
              <span className="caso__antetitulo">{caso.trabajo.antetitulo}</span>
              <h2 id="caso-trabajo">{caso.trabajo.titulo}</h2>
            </div>
            <p className="caso__parrafo"><Texto valor={caso.trabajo.intro} /></p>
            <dl className="caso__areas">
              {caso.trabajo.tipos.map((tipo) => (
                <div key={tipo.titulo}>
                  <dt>{tipo.titulo}</dt>
                  <dd><Texto valor={tipo.texto} /></dd>
                </div>
              ))}
            </dl>
            {caso.trabajo.clientes && <p className="caso__clientes"><Texto valor={caso.trabajo.clientes} /></p>}
          </section>
        )}

        {caso.modulos.length > 0 && (
          <section className="caso__seccion" aria-labelledby="caso-modulos">
            <div className="caso__seccion-titulo">
              <span className="caso__antetitulo">{t.orgullo}</span>
              <h2 id="caso-modulos">{t.destacados}</h2>
            </div>
            <div className="caso__modulos">{caso.modulos.map((modulo, i) => <Modulo key={i} modulo={modulo} t={t} />)}</div>
          </section>
        )}

        {caso.otrasAreas.length > 0 && (
          <section className="caso__seccion" aria-labelledby="caso-otras">
            <div className="caso__seccion-titulo">
              <span className="caso__antetitulo">{t.ademas}</span>
              <h2 id="caso-otras">{t.otras}</h2>
            </div>
            <dl className="caso__areas">
              {caso.otrasAreas.map((area) => (
                <div key={area.titulo}>
                  <dt>{area.titulo}</dt>
                  <dd><Texto valor={area.texto} /></dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="caso__seccion" aria-labelledby="caso-tecnologias">
          <div className="caso__seccion-titulo">
            <h2 id="caso-tecnologias">{t.tecnologias}</h2>
          </div>
          <div className="caso__tecnologias">
            {caso.tecnologias.map((grupo) => (
              <div key={grupo.area}><h3>{grupo.area}</h3><Pills items={grupo.items} /></div>
            ))}
          </div>
        </section>

        <Link className="caso__siguiente" to={`/proyectos/${siguiente.id}`}>
          <span><span className="caso__siguiente-etiqueta">{t.siguiente}</span><b>{siguiente.nombre}</b></span>
          <span className="caso__siguiente-flecha" aria-hidden="true">→</span>
        </Link>
      </main>

      <Footer />
    </>
  )
}

export default Caso
