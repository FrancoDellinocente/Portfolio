import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import './Welcome.css'
import TituloRotativo from '../TituloRotativo/TituloRotativo'
import BotonTema from '../BotonTema/BotonTema'
import BotonIdioma from '../BotonIdioma/BotonIdioma'
import { useIdioma, useTraducido } from '../../i18n/idioma'
import SECCIONES, { CONTACTO, DURACION_SCROLL } from '../Navbar/secciones'
import { prefiereMenosMovimiento } from '../../utils/preferencias'

// Líneas del logo que forman la grilla del inicio.
// x1, x2, y: coordenadas en el logo (viewBox 70.5 × 32) para el estado compacto.
// orden: escalonado de la animación Corte.
const LINEAS = [
  { id: 'f1', x1: 1, x2: 27, y: 1, orden: 2 },
  { id: 'f2', x1: 1, x2: 14, y: 16, orden: 3 },
  { id: 'f3', x1: 1, x2: 7, y: 31, orden: 4 },
  { id: 'd1', x1: 37, x2: 63, y: 1, orden: 0 },
  { id: 'd2', x1: 37, x2: 63, y: 31, orden: 1 },
  { id: 'd3', x1: 56.5, x2: 69.5, y: 11, orden: 3 },
  { id: 'd4', x1: 56.5, x2: 69.5, y: 21, orden: 4 },
]

const DURACION_LOGO_COMPACTO = 1600

const TEXTOS = {
  es: { secciones: 'Secciones', bajar: 'Bajar a Proyectos', contactame: 'Contáctame' },
  en: { secciones: 'Sections', bajar: 'Scroll down to Projects', contactame: 'Contact me' },
}

// Pantalla de inicio "Apertura + Índice": el logo arranca armado en el centro y se abre;
// el nombre queda adentro de la D y las líneas de la F son el menú. Ver DESIGN.md.
const Welcome = () => {
  const [compacto, setCompacto] = useState(() => !prefiereMenosMovimiento())
  const t = TEXTOS[useIdioma().idioma]
  const secciones = useTraducido(SECCIONES)

  useEffect(() => {
    const apertura = setTimeout(() => setCompacto(false), DURACION_LOGO_COMPACTO)
    return () => clearTimeout(apertura)
  }, [])

  return (
    <section className="welcome" id="inicio">
      <div className={`welcome__lienzo ${compacto ? 'welcome__lienzo--compacto' : ''}`}>
        {LINEAS.map((linea) => (
          <span
            key={linea.id}
            className={`welcome__linea welcome__linea--${linea.id}`}
            style={{ '--x1': linea.x1, '--x2': linea.x2, '--ly': linea.y, '--orden': linea.orden }}
            aria-hidden="true"
          />
        ))}
        <span className="welcome__guion" aria-hidden="true" />

        <nav className="welcome__indice" aria-label={t.secciones}>
          {secciones.map((seccion, i) => (
            <Link
              key={seccion.id}
              className={`welcome__indice-link welcome__indice-link--${i + 1}`}
              style={{ '--orden': i }}
              href={`#${seccion.id}`}
              to={seccion.id}
              smooth={true}
              offset={seccion.offset}
              duration={DURACION_SCROLL}
            >
              {seccion.nombre}
            </Link>
          ))}
        </nav>

        <div className="welcome__nombre">
          <h1 className="welcome__titulo">Franco<br />Dellinocente</h1>
          <TituloRotativo />
        </div>

        <div className="welcome__tema welcome__tardio">
          <BotonIdioma />
          <BotonTema />
        </div>

        <div className="welcome__barra welcome__tardio">
          <div className="welcome__redes">
            <a className="welcome__red" href="https://github.com/FrancoDellinocente" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span className="welcome__red-nombre">GitHub</span>
            </a>
            <a className="welcome__red" href="https://www.linkedin.com/in/franco-dellinocente-87008122a/" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
              </svg>
              <span className="welcome__red-nombre">LinkedIn</span>
            </a>
          </div>
          <Link
            className="welcome__scroll"
            href={`#${SECCIONES[0].id}`}
            to={SECCIONES[0].id}
            smooth={true}
            offset={SECCIONES[0].offset}
            duration={DURACION_SCROLL}
            aria-label={t.bajar}
          >
            <span className="welcome__scroll-linea" />
          </Link>
          <Link
            className="welcome__contacto"
            href={`#${CONTACTO.id}`}
            to={CONTACTO.id}
            smooth={true}
            offset={CONTACTO.offset}
            duration={DURACION_SCROLL}
          >
            {t.contactame} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Welcome
