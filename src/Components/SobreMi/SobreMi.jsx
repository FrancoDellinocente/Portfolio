/* eslint-disable react/prop-types */
import { Fragment, useEffect, useRef } from 'react'
import './SobreMi.css'
import Foto from '../../assets/Foto1.png'
import { CAPITULOS, HABILIDADES, APRENDIENDO } from '../../data/sobreMi'
import { prefiereMenosMovimiento } from '../../utils/preferencias'
import { useIdioma, useTraducido } from '../../i18n/idioma'

const TEXTOS = {
  es: { antetitulo: 'Persona y habilidades', titulo: 'Sobre mí', habilidades: 'Habilidades', diario: 'En rojo: uso diario', aprendiendo: 'Aprendiendo' },
  en: { antetitulo: 'Profile and skills', titulo: 'About me', habilidades: 'Skills', diario: 'In red: daily use', aprendiendo: 'Learning' },
}

// Separa el texto en tramos comunes y palabras clave (las que van entre [[ ]])
const tramos = (texto) =>
  texto
    .split(/(\[\[.+?\]\])/)
    .filter(Boolean)
    .map((tramo) => (tramo.startsWith('[[') ? { clave: true, texto: tramo.slice(2, -2) } : { clave: false, texto: tramo }))

// Cada palabra va en su propio span para poder encenderla al bajar
const Palabras = ({ texto }) =>
  texto.split(/(\s+)/).map((pieza, i) => (/^\s*$/.test(pieza) ? pieza : <span key={i} className="sobremi__palabra">{pieza}</span>))

const Parrafo = ({ texto }) => (
  <p className="sobremi__parrafo">
    {tramos(texto).map((tramo, i) =>
      tramo.clave
        ? <span key={i} className="sobremi__clave"><Palabras texto={tramo.texto} /></span>
        : <Fragment key={i}><Palabras texto={tramo.texto} /></Fragment>
    )}
  </p>
)

// Duotono azul y crema para la foto. En oscuro, las sombras van a un azul más profundo.
// La variable --duo (index.css) elige el filtro según el tema.
const MATRIZ_GRISES = '.2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  0 0 0 1 0'
const FiltroDuotono = ({ id, sombraG, sombraB }) => (
  <filter id={id} colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values={MATRIZ_GRISES} />
    <feComponentTransfer>
      <feFuncR type="linear" slope="1.25" intercept="-.1" />
      <feFuncG type="linear" slope="1.25" intercept="-.1" />
      <feFuncB type="linear" slope="1.25" intercept="-.1" />
    </feComponentTransfer>
    <feComponentTransfer>
      <feFuncR type="table" tableValues="0 .992" />
      <feFuncG type="table" tableValues={`${sombraG} .941`} />
      <feFuncB type="table" tableValues={`${sombraB} .835`} />
    </feComponentTransfer>
  </filter>
)

// Sección Sobre mí, concepto "Relato": texto grande que se enciende palabra por palabra
// mientras se baja, con la foto fija al costado y las habilidades adentro de una D. Ver DESIGN.md.
const SobreMi = () => {
  const seccionRef = useRef(null)
  const barraRef = useRef(null)
  const capituloRef = useRef(null)
  const dRef = useRef(null)
  const t = TEXTOS[useIdioma().idioma]
  const capitulos = useTraducido(CAPITULOS)
  const habilidades = useTraducido(HABILIDADES)
  const aprendiendo = useTraducido(APRENDIENDO)

  // Encendido de palabras, barra de lectura y nombre del capítulo actual.
  // Se maneja directo sobre el DOM para no volver a renderizar en cada scroll.
  // Sin JS o con movimiento reducido, todo el texto queda encendido.
  // Vuelve a armarse al cambiar de idioma, porque cambian los párrafos.
  useEffect(() => {
    if (prefiereMenosMovimiento()) return
    const seccion = seccionRef.current
    const parrafos = [...seccion.querySelectorAll('.sobremi__parrafo')].map((p) => ({
      p,
      palabras: [...p.querySelectorAll('.sobremi__palabra')],
      claves: [...p.querySelectorAll('.sobremi__clave')].map((clave) => ({
        clave,
        ultima: [...clave.querySelectorAll('.sobremi__palabra')].pop(),
      })),
    }))
    const total = parrafos.reduce((suma, { palabras }) => suma + palabras.length, 0)
    seccion.classList.add('sobremi--animado')

    let cuadro = 0
    const actualizar = () => {
      cuadro = 0
      const alto = window.innerHeight
      let encendidas = 0
      let capitulo = 0
      parrafos.forEach(({ p, palabras, claves }, i) => {
        const caja = p.getBoundingClientRect()
        const avance = Math.min(1, Math.max(0, (alto * 0.8 - caja.top) / (caja.height + alto * 0.2)))
        const cantidad = Math.round(avance * palabras.length)
        palabras.forEach((palabra, j) => palabra.classList.toggle('sobremi__palabra--on', j < cantidad))
        claves.forEach(({ clave, ultima }) => clave.classList.toggle('sobremi__clave--on', ultima.classList.contains('sobremi__palabra--on')))
        encendidas += cantidad
        if (avance > 0.04) capitulo = i
      })
      barraRef.current.style.setProperty('--avance', (encendidas / total).toFixed(3))
      capituloRef.current.textContent = capitulos[capitulo].titulo
    }
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(actualizar) }

    actualizar()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      seccion.classList.remove('sobremi--animado')
    }
  }, [capitulos])

  // La D se dibuja una sola vez, cuando aparece en pantalla
  useEffect(() => {
    if (prefiereMenosMovimiento()) return
    const d = dRef.current
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      d.classList.add('sobremi__dbox--dibujada')
      observador.disconnect()
    }, { threshold: 0.45 })
    observador.observe(d)
    return () => observador.disconnect()
  }, [])

  return (
    <section className="sobremi" id="sobreMiRef" ref={seccionRef}>
      <svg className="sobremi__filtros" aria-hidden="true" focusable="false">
        <FiltroDuotono id="duo-claro" sombraG=".188" sombraB=".286" />
        <FiltroDuotono id="duo-oscuro" sombraG=".09" sombraB=".15" />
      </svg>

      <div className="sobremi__cabecera">
        <p className="sobremi__antetitulo">{t.antetitulo}</p>
        <h2 className="sobremi__titulo">{t.titulo}</h2>
      </div>

      <div className="sobremi__contenido">
        <aside className="sobremi__lateral">
          {/* El fondo va en el marco: si estuviera en la imagen, el filtro también lo teñiría */}
          <div className="sobremi__marco">
            <img className="sobremi__foto" src={Foto} alt="Franco Dellinocente" />
          </div>
          <span className="sobremi__barra" ref={barraRef} aria-hidden="true" />
          <p className="sobremi__capitulo" ref={capituloRef} aria-hidden="true">{capitulos[0].titulo}</p>
        </aside>

        <div className="sobremi__relato">
          {capitulos.map((capitulo) => <Parrafo key={capitulo.titulo} texto={capitulo.texto} />)}
        </div>
      </div>

      <div className="sobremi__dbox" ref={dRef}>
        {['arriba', 'abajo', 'corta-1', 'corta-2'].map((parte) => (
          <span key={parte} className={`sobremi__d sobremi__d--${parte}`} aria-hidden="true" />
        ))}
        <div className="sobremi__dbox-cabecera">
          <h3 className="sobremi__antetitulo">{t.habilidades}</h3>
          <p className="sobremi__nota">{t.diario} · {t.aprendiendo}: <span>{aprendiendo}</span></p>
        </div>
        <div className="sobremi__areas">
          {habilidades.map(({ area, diario, otras }) => (
            <div key={area} className="sobremi__area">
              <h4 className="sobremi__antetitulo">{area}</h4>
              <ul className="sobremi__lista">
                {diario.map((item) => <li key={item} className="sobremi__habilidad sobremi__habilidad--diaria">{item}</li>)}
                {otras.map((item) => <li key={item} className="sobremi__habilidad">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SobreMi
