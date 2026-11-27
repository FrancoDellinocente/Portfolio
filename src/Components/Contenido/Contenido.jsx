/* eslint-disable react/prop-types */
import { Fragment } from 'react'
import './Contenido.css'
import { esPendiente } from '../../utils/pendiente'
import { useIdioma } from '../../i18n/idioma'

const TEXTOS = {
  es: {
    pendiente: 'Contenido pendiente',
    ampliarVideo: 'Ampliar el video',
    ampliar: 'Ampliar',
    ampliarImagen: (alt) => `Ampliar la imagen: ${alt}`,
    ampliarMiniatura: (alt) => `Ampliar: ${alt}`,
    reserva: (descripcion) => `Acá va ${descripcion}.`,
  },
  en: {
    pendiente: 'Pending content',
    ampliarVideo: 'Enlarge the video',
    ampliar: 'Enlarge',
    ampliarImagen: (alt) => `Enlarge the image: ${alt}`,
    ampliarMiniatura: (alt) => `Enlarge: ${alt}`,
    reserva: (descripcion) => `Placeholder for ${descripcion}.`,
  },
}

// Piezas para mostrar el contenido de src/data: textos con partes pendientes,
// imágenes o videos, píldoras y enlaces.

const Pendiente = ({ children }) => {
  const t = TEXTOS[useIdioma().idioma]
  return <span className="pendiente" title={t.pendiente}>{children}</span>
}

// Un string, un pendiente(...) o una lista de ambos
export const Texto = ({ valor }) => {
  if (valor == null) return null
  if (Array.isArray(valor)) {
    return valor.map((parte, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        <Texto valor={parte} />
      </Fragment>
    ))
  }
  if (esPendiente(valor)) return <Pendiente>{valor.pendiente}</Pendiente>
  return valor
}

const IconoAmpliar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5" />
  </svg>
)

// Imagen o video. Con alAbrir se puede ampliar en el visor (ver Visor.jsx).
// Si la pieza trae `recorte` ({ x, y, zoom }), se muestra solo esa parte; el visor la abre entera.
export const Media = ({ media, descripcion, className = '', alAbrir }) => {
  const t = TEXTOS[useIdioma().idioma]
  if (media?.tipo === 'video') {
    const video = (
      <video
        className={`media ${alAbrir ? '' : className}`}
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        preload="metadata"
        controls
        muted
        playsInline
      />
    )
    if (!alAbrir) return video
    return (
      <div className={`media-ampliable ${className}`}>
        {video}
        <button type="button" className="media-ampliable__icono" onClick={alAbrir} aria-label={t.ampliarVideo} title={t.ampliar}>
          <IconoAmpliar />
        </button>
      </div>
    )
  }
  if (media?.tipo === 'imagen') {
    if (!alAbrir) return <img className={`media ${className}`} src={media.src} alt={media.alt} loading="lazy" />
    const { recorte } = media
    return (
      <button
        type="button"
        className={`media-ampliable media-ampliable--imagen ${recorte ? 'media-ampliable--recorte' : ''} ${className}`}
        style={recorte ? { '--rx': recorte.x, '--ry': recorte.y, '--rzoom': recorte.zoom } : undefined}
        onClick={alAbrir}
        aria-label={t.ampliarImagen(media.alt)}
      >
        <img className="media" src={media.src} alt={media.alt} loading="lazy" />
        <span className="media-ampliable__icono" aria-hidden="true"><IconoAmpliar /></span>
      </button>
    )
  }
  return (
    <div className={`media media--pendiente ${className}`}>
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M10 9.5v5l4-2.5z" fill="currentColor" />
        </svg>
        {t.reserva(descripcion)}
      </span>
    </div>
  )
}

// Miniaturas que abren la captura en el visor; alAbrir recibe la posición de la miniatura
export const Galeria = ({ imagenes, alAbrir, className = '' }) => {
  const t = TEXTOS[useIdioma().idioma]
  return (
  <ul className={`galeria ${className}`}>
    {imagenes.map((img, i) => (
      <li key={img.src}>
        <button type="button" className="galeria__enlace" onClick={() => alAbrir(i)} aria-label={t.ampliarMiniatura(img.alt)} title={img.alt}>
          <img className="galeria__imagen" src={img.src} alt="" loading="lazy" />
        </button>
      </li>
    ))}
  </ul>
  )
}

export const Pills =({ items, className = '' }) => (
  <ul className={`pills ${className}`}>
    {items.map((item, i) => (
      <li key={i} className="pills__item"><Texto valor={item} /></li>
    ))}
  </ul>
)

// Enlace externo; si la URL todavía falta, muestra el recuadro pendiente
export const Enlace = ({ enlace, className = 'enlace-linea' }) =>
  esPendiente(enlace.url)
    ? <Pendiente>{enlace.url.pendiente}</Pendiente>
    : <a className={className} href={enlace.url} target="_blank" rel="noreferrer">{enlace.nombre}</a>

export default Pendiente
