import { animateScroll } from 'react-scroll'
import './Footer.css'
import LogoPortfolio from '../../assets/LogoPortfolio'
import { DURACION_SCROLL } from '../Navbar/secciones'
import { ENLACES, CURRICULUM } from '../../data/contacto'
import { useIdioma, useTraducido } from '../../i18n/idioma'

const TEXTOS = {
  es: { pie: 'Pie de página', curriculum: 'Currículum', arriba: 'Volver arriba' },
  en: { pie: 'Footer', curriculum: 'Résumé', arriba: 'Back to top' },
}

// Pie de página: logo chico y nombre a la izquierda; GitHub, LinkedIn, Currículum y Volver arriba a la derecha.
const Footer = () => {
  const t = TEXTOS[useIdioma().idioma]
  const curriculum = useTraducido(CURRICULUM)

  const volverArriba = (e) => {
    e.preventDefault()
    animateScroll.scrollToTop({ duration: DURACION_SCROLL, smooth: true })
  }

  return (
    <footer className="pie">
      <div className="pie__marca">
        <LogoPortfolio grosor={3.6} animado={false} className="pie__logo" aria-hidden="true" />
        <span>Franco Dellinocente · {new Date().getFullYear()}</span>
      </div>
      <nav className="pie__enlaces" aria-label={t.pie}>
        <a className="pie__enlace" href={ENLACES.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="pie__enlace" href={ENLACES.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="pie__enlace" href={curriculum.url} download={curriculum.archivo}>{t.curriculum}</a>
        <a className="pie__enlace" href="#inicio" onClick={volverArriba}>{t.arriba} <span aria-hidden="true">↑</span></a>
      </nav>
    </footer>
  )
}

export default Footer
