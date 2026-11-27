/* eslint-disable react/prop-types */
import './BotonTema.css'
import { alternarTema } from '../../utils/preferencias'
import { useIdioma } from '../../i18n/idioma'

const ETIQUETA = {
  es: 'Cambiar entre tema claro y oscuro',
  en: 'Switch between light and dark theme',
}

const BotonTema = ({ className = '' }) => {
  const { idioma } = useIdioma()
  return (
  <button
    type="button"
    className={`boton-tema ${className}`}
    onClick={alternarTema}
    aria-label={ETIQUETA[idioma]}
    title={ETIQUETA[idioma]}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
    </svg>
  </button>
  )
}

export default BotonTema
