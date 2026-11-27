/* eslint-disable react/prop-types */
import './BotonIdioma.css'
import { useIdioma } from '../../i18n/idioma'

const ETIQUETA = {
  es: 'Cambiar el idioma a inglés',
  en: 'Switch language to Spanish',
}

// Botón de idioma: ES y EN separados por el guión rojo; el activo queda resaltado.
// Va a la izquierda del botón de tema. Al pasar el mouse, el guión da media vuelta.
const BotonIdioma = ({ className = '' }) => {
  const { idioma, cambiarIdioma } = useIdioma()
  const otro = idioma === 'es' ? 'en' : 'es'

  return (
    <button
      type="button"
      className={`boton-idioma ${className}`}
      onClick={() => cambiarIdioma(otro)}
      aria-label={ETIQUETA[idioma]}
      title={ETIQUETA[idioma]}
    >
      <span className={`boton-idioma__codigo ${idioma === 'es' ? 'boton-idioma__codigo--activo' : ''}`} aria-hidden="true">ES</span>
      <span className="boton-idioma__guion" aria-hidden="true" />
      <span className={`boton-idioma__codigo ${idioma === 'en' ? 'boton-idioma__codigo--activo' : ''}`} aria-hidden="true">EN</span>
    </button>
  )
}

export default BotonIdioma
