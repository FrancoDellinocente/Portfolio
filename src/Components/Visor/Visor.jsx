/* eslint-disable react/prop-types */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import './Visor.css'
import { useIdioma } from '../../i18n/idioma'

const TEXTOS = {
  es: { alejar: 'Alejar', acercar: 'Acercar', salirPantalla: 'Salir de pantalla completa', pantalla: 'Pantalla completa', cerrar: 'Cerrar', cerrarEsc: 'Cerrar (Esc)', anterior: 'Anterior', siguiente: 'Siguiente' },
  en: { alejar: 'Zoom out', acercar: 'Zoom in', salirPantalla: 'Exit full screen', pantalla: 'Full screen', cerrar: 'Close', cerrarEsc: 'Close (Esc)', anterior: 'Previous', siguiente: 'Next' },
}

// Visor de imágenes y videos en un modal, con una o varias piezas.
// Uso: const abrir = useVisor(); abrir([imagen, video, ...], indiceInicial)
// Cada pieza es { tipo: 'imagen' | 'video', src, alt, poster? } (las de src/data/proyectos.js).
// Se cierra con la ✕, con Esc, tocando afuera o con el botón "atrás" del navegador o del celular.

const VisorContext = createContext(() => {})
export const useVisor = () => useContext(VisorContext)

const ZOOM = 2.2
const MARCA_HISTORIAL = 'visor'

const Icono = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)
const IconoCerrar = () => <Icono><path d="M6 6l12 12M18 6L6 18" /></Icono>
const IconoAnterior = () => <Icono><path d="M15 5l-7 7 7 7" /></Icono>
const IconoSiguiente = () => <Icono><path d="M9 5l7 7-7 7" /></Icono>
const IconoAcercar = () => <Icono><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.4-4.4M8.5 11h5M11 8.5v5" /></Icono>
const IconoAlejar = () => <Icono><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.4-4.4M8.5 11h5" /></Icono>
const IconoPantallaCompleta = () => <Icono><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Icono>
const IconoSalirPantallaCompleta = () => <Icono><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></Icono>

const Visor = ({ items, inicial, onCerrar }) => {
  const dialogo = useRef(null)
  const caja = useRef(null)
  const toque = useRef(null)
  const [indice, setIndice] = useState(inicial)
  const t = TEXTOS[useIdioma().idioma]
  const [zoom, setZoom] = useState(false)
  const [origen, setOrigen] = useState('50% 50%')
  const [pantallaCompleta, setPantallaCompleta] = useState(false)
  const pieza = items[indice]
  const varias = items.length > 1
  const sePuedePantallaCompleta = typeof document !== 'undefined' && document.fullscreenEnabled

  // Cerrar pasa por el historial: así el botón "atrás" también cierra el visor
  const cerrar = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    if (window.history.state?.[MARCA_HISTORIAL]) window.history.back()
    else onCerrar()
  }, [onCerrar])

  const ir = useCallback((paso) => {
    setIndice((i) => (i + paso + items.length) % items.length)
  }, [items.length])

  useEffect(() => {
    const el = dialogo.current
    if (!el.open) el.showModal()
    if (!window.history.state?.[MARCA_HISTORIAL]) {
      window.history.pushState({ ...window.history.state, [MARCA_HISTORIAL]: true }, '')
    }
    const alVolver = () => { if (!window.history.state?.[MARCA_HISTORIAL]) onCerrar() }
    const alCambiarPantalla = () => setPantallaCompleta(Boolean(document.fullscreenElement))
    window.addEventListener('popstate', alVolver)
    document.addEventListener('fullscreenchange', alCambiarPantalla)
    const overflowPrevio = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('popstate', alVolver)
      document.removeEventListener('fullscreenchange', alCambiarPantalla)
      document.documentElement.style.overflow = overflowPrevio
    }
  }, [onCerrar])

  // Al cambiar de pieza se vuelve al tamaño normal
  useEffect(() => { setZoom(false); setOrigen('50% 50%') }, [indice])

  const alCancelar = (e) => { e.preventDefault(); cerrar() }

  const alTeclear = (e) => {
    if (e.target.tagName === 'VIDEO') return
    if (varias && e.key === 'ArrowRight') { e.preventDefault(); ir(1) }
    if (varias && e.key === 'ArrowLeft') { e.preventDefault(); ir(-1) }
  }

  // Tocar el fondo (fuera de la imagen o el video) cierra
  const alTocarFondo = (e) => { if (e.target === e.currentTarget) cerrar() }

  const origenDesde = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100))
    return `${x}% ${y}%`
  }

  const alternarZoom = (e) => {
    if (e) setOrigen(origenDesde(e))
    setZoom((z) => !z)
  }

  const alMover = (e) => { if (zoom) setOrigen(origenDesde(e)) }

  // Deslizar con el dedo para pasar de una pieza a otra
  const alEmpezarToque = (e) => { toque.current = { x: e.clientX, y: e.clientY } }
  const alTerminarToque = (e) => {
    const inicio = toque.current
    toque.current = null
    if (!inicio || zoom || !varias || e.pointerType === 'mouse') return
    const dx = e.clientX - inicio.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - inicio.y)) ir(dx < 0 ? 1 : -1)
  }

  const alternarPantallaCompleta = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else caja.current?.requestFullscreen?.().catch(() => {})
  }

  return (
    <dialog
      ref={dialogo}
      className="visor"
      aria-label={pieza.alt}
      onCancel={alCancelar}
      onKeyDown={alTeclear}
    >
      <div ref={caja} className="visor__caja">
        <div className="visor__barra">
          <p className="visor__pie">
            {varias && <span className="visor__contador">{indice + 1} / {items.length}</span>}
            <span className="visor__texto">{pieza.alt}</span>
          </p>
          <div className="visor__acciones">
            {pieza.tipo === 'imagen' && (
              <button type="button" className="visor__boton" onClick={() => alternarZoom()} aria-label={zoom ? t.alejar : t.acercar} title={zoom ? t.alejar : t.acercar}>
                {zoom ? <IconoAlejar /> : <IconoAcercar />}
              </button>
            )}
            {sePuedePantallaCompleta && (
              <button
                type="button"
                className="visor__boton"
                onClick={alternarPantallaCompleta}
                aria-label={pantallaCompleta ? t.salirPantalla : t.pantalla}
                title={pantallaCompleta ? t.salirPantalla : t.pantalla}
              >
                {pantallaCompleta ? <IconoSalirPantallaCompleta /> : <IconoPantallaCompleta />}
              </button>
            )}
            <button type="button" className="visor__boton visor__boton--cerrar" onClick={cerrar} aria-label={t.cerrar} title={t.cerrarEsc} autoFocus>
              <IconoCerrar />
            </button>
          </div>
        </div>

        <div
          className="visor__escenario"
          onClick={alTocarFondo}
          onPointerDown={alEmpezarToque}
          onPointerUp={alTerminarToque}
        >
          {pieza.tipo === 'video' ? (
            <video
              key={pieza.src}
              className="visor__pieza"
              src={pieza.src}
              poster={pieza.poster}
              aria-label={pieza.alt}
              controls
              autoPlay
              muted
              playsInline
            />
          ) : (
            <img
              key={pieza.src}
              className={`visor__pieza visor__imagen ${zoom ? 'visor__imagen--zoom' : ''}`}
              src={pieza.src}
              alt={pieza.alt}
              style={{ transformOrigin: origen, '--zoom': ZOOM }}
              onClick={alternarZoom}
              onPointerMove={alMover}
              draggable={false}
            />
          )}

          {varias && (
            <>
              <button type="button" className="visor__flecha visor__flecha--anterior" onClick={() => ir(-1)} aria-label={t.anterior}>
                <IconoAnterior />
              </button>
              <button type="button" className="visor__flecha visor__flecha--siguiente" onClick={() => ir(1)} aria-label={t.siguiente}>
                <IconoSiguiente />
              </button>
            </>
          )}
        </div>

        {varias && (
          <ul className="visor__miniaturas">
            {items.map((item, i) => (
              <li key={item.src}>
                <button
                  type="button"
                  className="visor__miniatura"
                  aria-current={i === indice ? 'true' : undefined}
                  aria-label={`${i + 1}: ${item.alt}`}
                  onClick={() => setIndice(i)}
                >
                  <img src={item.tipo === 'video' ? item.poster : item.src} alt="" loading="lazy" />
                  {item.tipo === 'video' && (
                    <span className="visor__miniatura-video" aria-hidden="true">
                      <svg viewBox="0 0 24 24"><path d="M9 7v10l8-5z" fill="currentColor" /></svg>
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  )
}

export const VisorProvider = ({ children }) => {
  const [abierto, setAbierto] = useState(null)
  const abrir = useCallback((items, indice = 0) => {
    const piezas = items.filter((item) => item?.tipo === 'imagen' || item?.tipo === 'video')
    if (piezas.length > 0) setAbierto({ items: piezas, indice: Math.min(indice, piezas.length - 1) })
  }, [])
  const cerrar = useCallback(() => setAbierto(null), [])

  return (
    <VisorContext.Provider value={abrir}>
      {children}
      {abierto && <Visor items={abierto.items} inicial={abierto.indice} onCerrar={cerrar} />}
    </VisorContext.Provider>
  )
}
