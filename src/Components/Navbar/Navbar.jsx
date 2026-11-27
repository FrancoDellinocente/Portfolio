import { useEffect, useRef, useState } from 'react'
import { Link, animateScroll } from 'react-scroll'
import './Navbar.css'
import LogoPortfolio from '../../assets/LogoPortfolio'
import BotonTema from '../BotonTema/BotonTema'
import BotonIdioma from '../BotonIdioma/BotonIdioma'
import { useIdioma, useTraducido } from '../../i18n/idioma'
import SECCIONES, { DURACION_SCROLL } from './secciones'

// A partir de cuántos píxeles de scroll aparece el menú
const UMBRAL_VISIBLE = 30
// Cada cuánto el guión del logo da media vuelta
const GIRO_LOGO = 15000
// Largo de la línea debajo de cada link del panel de celular: decreciente, como la F
const LARGOS_PANEL = ['100%', '66%', '40%']

const TEXTOS = {
  es: { inicio: 'Volver al inicio', principal: 'Principal', abrir: 'Abrir menú', cerrar: 'Cerrar menú', secciones: 'Secciones' },
  en: { inicio: 'Back to the top', principal: 'Main', abrir: 'Open menu', cerrar: 'Close menu', secciones: 'Sections' },
}

// Menú superior: oculto en el inicio, aparece apenas se baja un poco.
// En celular se abre un panel con el botón de tres líneas (las de la F).
const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const [abierto, setAbierto] = useState(false)
  // Cambia cada vez que el menú aparece, para que el logo repita la animación Corte
  const [apariciones, setApariciones] = useState(0)

  const visibleRef = useRef(false)
  const t = TEXTOS[useIdioma().idioma]
  const secciones = useTraducido(SECCIONES)

  useEffect(() => {
    const revisar = () => {
      const mostrar = window.scrollY > UMBRAL_VISIBLE
      if (mostrar === visibleRef.current) return
      visibleRef.current = mostrar
      setVisible(mostrar)
      if (mostrar) setApariciones((n) => n + 1)
      else setAbierto(false)
    }
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const cerrarConEscape = (e) => { if (e.key === 'Escape') setAbierto(false) }
    window.addEventListener('keydown', cerrarConEscape)
    return () => window.removeEventListener('keydown', cerrarConEscape)
  }, [abierto])

  const volverAlInicio = (e) => {
    e.preventDefault()
    setAbierto(false)
    animateScroll.scrollToTop({ duration: DURACION_SCROLL, smooth: true })
  }

  const linkProps = (seccion) => ({
    href: `#${seccion.id}`,
    to: seccion.id,
    spy: true,
    smooth: true,
    offset: seccion.offset,
    duration: DURACION_SCROLL,
  })

  return (
    <header className={`navbar ${visible ? 'navbar--visible' : ''} ${abierto ? 'navbar--abierto' : ''}`}>
      <div className="navbar__barra">
        <a className="navbar__logo" href="#inicio" onClick={volverAlInicio} aria-label={t.inicio}>
          <LogoPortfolio key={apariciones} grosor={3.4} giro={GIRO_LOGO} />
        </a>

        <nav className="navbar__nav" aria-label={t.principal}>
          <ul className="navbar__links">
            {secciones.map((seccion) => (
              <li key={seccion.id}>
                <Link className="navbar__link" activeClass="navbar__link--activo" {...linkProps(seccion)}>
                  {seccion.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__acciones">
          <BotonIdioma />
          <BotonTema />
          <button
            type="button"
            className="navbar__menu"
            onClick={() => setAbierto((a) => !a)}
            aria-expanded={abierto}
            aria-controls="navbar-panel"
            aria-label={abierto ? t.cerrar : t.abrir}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav id="navbar-panel" className="navbar__panel" aria-label={t.secciones}>
        {secciones.map((seccion, i) => (
          <Link
            key={seccion.id}
            className="navbar__panel-link"
            style={{ '--largo': LARGOS_PANEL[i] }}
            onClick={() => setAbierto(false)}
            {...linkProps(seccion)}
          >
            {seccion.nombre}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
