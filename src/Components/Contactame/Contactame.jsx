/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contactame.css'
import { ESTADO, RESPUESTA, MOTIVOS, ENLACES, CURRICULUM } from '../../data/contacto'
import { IconoLinkedIn, IconoGitHub, IconoCurriculum } from '../Iconos/Iconos'
import { prefiereMenosMovimiento } from '../../utils/preferencias'
import { useIdioma, useTraducido } from '../../i18n/idioma'

// Credenciales de EmailJS (archivo .env)
const SERVICIO = import.meta.env.VITE_USER_ID
const PLANTILLA = import.meta.env.VITE_TEMPLATE_ID
const CLAVE_PUBLICA = import.meta.env.VITE_PUBLIC_KEY

// Los nombres coinciden con las variables de la plantilla de EmailJS.
// `subject` guarda la posición del motivo elegido, para no perderlo al cambiar de idioma.
const CAMPOS = ['name', 'user_email', 'subject', 'message']
const VACIO = { name: '', user_email: '', subject: '', message: '' }
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const TEXTOS = {
  es: {
    antetitulo: 'Hablemos',
    titulo: 'Contacto',
    bajada: '¿Tienes una propuesta o un proyecto en mente?',
    texto: 'Escríbeme y te respondo lo antes posible. También puedes encontrarme en LinkedIn o ver mi código en GitHub.',
    canales: { linkedin: 'Experiencia y recomendaciones', github: 'Código y proyectos', curriculum: 'Currículum' },
    nombre: 'Nombre',
    correo: 'Correo',
    motivo: 'Motivo',
    mensaje: 'Mensaje',
    phNombre: 'Tu nombre',
    phCorreo: 'nombre@empresa.com',
    phMensaje: 'Cuéntame un poco sobre la idea, los plazos o lo que necesites.',
    errores: {
      nombre: 'Escribe tu nombre.',
      correoVacio: 'Escribe tu correo para poder responderte.',
      correoInvalido: 'Ese correo no parece válido: revisa que tenga @ y un dominio.',
      motivo: 'Elige un motivo.',
      mensaje: 'Cuéntame en qué te puedo ayudar.',
    },
    fallo: 'No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo, o escríbeme por LinkedIn.',
    enviar: 'Enviar mensaje',
    enviando: 'Enviando…',
    gracias: (nombre) => `¡Gracias, ${nombre}!`,
    llego: 'Tu mensaje llegó. Te respondo a',
    pronto: 'lo antes posible.',
    otro: 'Enviar otro mensaje',
  },
  en: {
    antetitulo: 'Let’s talk',
    titulo: 'Contact',
    bajada: 'Do you have a proposal or a project in mind?',
    texto: 'Write to me and I’ll get back to you as soon as possible. You can also find me on LinkedIn or browse my code on GitHub.',
    canales: { linkedin: 'Experience and recommendations', github: 'Code and projects', curriculum: 'Résumé' },
    nombre: 'Name',
    correo: 'Email',
    motivo: 'Reason',
    mensaje: 'Message',
    phNombre: 'Your name',
    phCorreo: 'name@company.com',
    phMensaje: 'Tell me a bit about the idea, the timeline or whatever you need.',
    errores: {
      nombre: 'Enter your name.',
      correoVacio: 'Enter your email so I can reply.',
      correoInvalido: 'That email doesn’t look valid: check that it has an @ and a domain.',
      motivo: 'Choose a reason.',
      mensaje: 'Tell me how I can help.',
    },
    fallo: 'The message couldn’t be sent. Check your connection and try again, or reach me on LinkedIn.',
    enviar: 'Send message',
    enviando: 'Sending…',
    gracias: (nombre) => `Thank you, ${nombre}!`,
    llego: 'Your message arrived. I’ll reply to',
    pronto: 'as soon as possible.',
    otro: 'Send another message',
  },
}

// Devuelve el código del error de un campo (se traduce al mostrarlo); vacío si está bien
const validar = (campo, valor) => {
  const v = String(valor).trim()
  if (campo === 'name') return v ? '' : 'nombre'
  if (campo === 'user_email') {
    if (!v) return 'correoVacio'
    return CORREO.test(v) ? '' : 'correoInvalido'
  }
  if (campo === 'subject') return v ? '' : 'motivo'
  return v ? '' : 'mensaje'
}

// Campo de texto: una línea de 2 px que se pone roja desde la izquierda al escribir
const Campo = ({ nombre, etiqueta, error, children }) => (
  <div className={`contacto__campo ${error ? 'contacto__campo--error' : ''}`}>
    <label className="contacto__etiqueta" htmlFor={`contacto-${nombre}`}>{etiqueta}</label>
    {children}
    <span className="contacto__raya" aria-hidden="true" />
    <p className="contacto__error" id={`contacto-${nombre}-error`} aria-live="polite">{error}</p>
  </div>
)

// Sección Contacto, concepto "Formulario en la D": invitación y canales a la izquierda,
// formulario adentro de una D a la derecha. Ver DESIGN.md.
const Contactame = () => {
  const seccionRef = useRef(null)
  const formRef = useRef(null)
  const graciasRef = useRef(null)
  const t = TEXTOS[useIdioma().idioma]
  const estado = useTraducido(ESTADO)
  const respuesta = useTraducido(RESPUESTA)
  const motivos = useTraducido(MOTIVOS)
  const curriculum = useTraducido(CURRICULUM)
  const [valores, setValores] = useState(VACIO)
  const [errores, setErrores] = useState({})
  // editando | enviando | enviado | error
  const [envio, setEnvio] = useState('editando')
  const [visible, setVisible] = useState(false)
  // Cambia para que la D se vuelva a dibujar al confirmar el envío
  const [dibujo, setDibujo] = useState(0)
  const [enviado, setEnviado] = useState({ nombre: '', correo: '' })

  const canales = [
    { id: 'linkedin', nombre: 'LinkedIn', detalle: t.canales.linkedin, url: ENLACES.linkedin, Icono: IconoLinkedIn, flecha: '→' },
    { id: 'github', nombre: 'GitHub', detalle: t.canales.github, url: ENLACES.github, Icono: IconoGitHub, flecha: '→' },
    { id: 'curriculum', nombre: t.canales.curriculum, detalle: 'PDF', url: curriculum.url, descarga: curriculum.archivo, Icono: IconoCurriculum, flecha: '↓' },
  ]

  // La entrada (la D se dibuja, el contenido aparece) corre una vez, al llegar a la sección
  useEffect(() => {
    if (prefiereMenosMovimiento()) return
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      setVisible(true)
      observador.disconnect()
    }, { threshold: 0.25 })
    observador.observe(seccionRef.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (envio === 'enviado') graciasRef.current?.focus()
  }, [envio])

  const actualizar = (campo, valor) => {
    setValores((v) => ({ ...v, [campo]: valor }))
    if (errores[campo]) setErrores((err) => ({ ...err, [campo]: validar(campo, valor) }))
    if (envio === 'error') setEnvio('editando')
  }

  // Al salir de un campo se valida solo si ya tiene algo escrito o si ya mostraba un error
  const salir = (e) => {
    const { name, value } = e.target
    if (value.trim() || errores[name]) setErrores((err) => ({ ...err, [name]: validar(name, value) }))
  }

  const enviar = async (e) => {
    e.preventDefault()
    const nuevos = Object.fromEntries(CAMPOS.map((campo) => [campo, validar(campo, valores[campo])]))
    setErrores(nuevos)
    const primero = CAMPOS.find((campo) => nuevos[campo])
    if (primero) {
      formRef.current.querySelector(`[name="${primero}"]`).focus()
      return
    }
    setEnvio('enviando')
    try {
      // El motivo viaja con el texto del botón elegido (el value del radio marcado)
      await emailjs.sendForm(SERVICIO, PLANTILLA, formRef.current, CLAVE_PUBLICA)
      setEnviado({ nombre: valores.name.trim().split(/\s+/)[0], correo: valores.user_email.trim() })
      setValores(VACIO)
      setEnvio('enviado')
      setDibujo((n) => n + 1)
    } catch {
      setEnvio('error')
    }
  }

  const error = (campo) => (errores[campo] ? t.errores[errores[campo]] : '')

  const propsCampo = (nombre) => ({
    id: `contacto-${nombre}`,
    name: nombre,
    value: valores[nombre],
    onChange: (e) => actualizar(nombre, e.target.value),
    onBlur: salir,
    'aria-invalid': errores[nombre] ? true : undefined,
    'aria-describedby': `contacto-${nombre}-error`,
  })

  return (
    <section className={`contacto ${visible ? 'contacto--visible' : ''}`} id="contactameRef" ref={seccionRef}>
      <div className="contacto__contenido">
        <div className="contacto__invitacion">
          <div className="contacto__cabecera contacto__entra">
            <p className="contacto__antetitulo">{t.antetitulo}</p>
            <h2 className="contacto__titulo">{t.titulo}</h2>
          </div>
          <p className="contacto__bajada contacto__entra" style={{ '--retraso': '80ms' }}>{t.bajada}</p>
          <p className="contacto__texto contacto__entra" style={{ '--retraso': '140ms' }}>{t.texto}</p>
          {estado && <p className="contacto__estado contacto__entra" style={{ '--retraso': '200ms' }}>{estado}</p>}
          <ul className="contacto__canales contacto__entra" style={{ '--retraso': '260ms' }}>
            {canales.map(({ id, nombre, detalle, url, descarga, Icono, flecha }) => (
              <li key={id}>
                {/* El currículum se descarga desde el mismo sitio; las redes se abren en otra pestaña */}
                <a className="contacto__canal" href={url} {...(descarga ? { download: descarga } : { target: '_blank', rel: 'noreferrer' })}>
                  <Icono className="contacto__icono" />
                  <span>
                    <span className="contacto__canal-nombre">{nombre}</span>
                    <span className="contacto__canal-detalle">{detalle}</span>
                  </span>
                  <span className="contacto__flecha" aria-hidden="true">{flecha}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contacto__dbox">
          {['arriba', 'abajo', 'corta-1', 'corta-2'].map((parte) => (
            <span key={`${parte}-${dibujo}`} className={`contacto__d contacto__d--${parte}`} aria-hidden="true" />
          ))}

          {envio === 'enviado' ? (
            <div className="contacto__gracias">
              <span className="contacto__guion" aria-hidden="true" />
              <p className="contacto__bajada" ref={graciasRef} tabIndex={-1}>{t.gracias(enviado.nombre)}</p>
              <p className="contacto__texto">{t.llego} <strong>{enviado.correo}</strong> {t.pronto}</p>
              <button type="button" className="contacto__otro" onClick={() => { setErrores({}); setEnvio('editando') }}>
                {t.otro}
              </button>
            </div>
          ) : (
            <form ref={formRef} className="contacto__form" onSubmit={enviar} noValidate>
              <div className="contacto__fila">
                <Campo nombre="name" etiqueta={t.nombre} error={error('name')}>
                  <input className="contacto__entrada" autoComplete="name" placeholder={t.phNombre} {...propsCampo('name')} />
                </Campo>
                <Campo nombre="user_email" etiqueta={t.correo} error={error('user_email')}>
                  <input className="contacto__entrada" type="email" autoComplete="email" placeholder={t.phCorreo} {...propsCampo('user_email')} />
                </Campo>
              </div>

              <fieldset className={`contacto__motivos ${errores.subject ? 'contacto__motivos--error' : ''}`} aria-describedby="contacto-subject-error">
                <legend className="contacto__etiqueta">{t.motivo}</legend>
                <div className="contacto__chips">
                  {motivos.map((motivo, i) => (
                    <label key={i} className="contacto__chip">
                      <input type="radio" name="subject" value={motivo} checked={valores.subject === String(i)} onChange={() => actualizar('subject', String(i))} />
                      <span>{motivo}</span>
                    </label>
                  ))}
                </div>
                <p className="contacto__error" id="contacto-subject-error" aria-live="polite">{error('subject')}</p>
              </fieldset>

              <Campo nombre="message" etiqueta={t.mensaje} error={error('message')}>
                <textarea className="contacto__entrada" rows="4" placeholder={t.phMensaje} {...propsCampo('message')} />
              </Campo>

              {envio === 'error' && <p className="contacto__fallo" role="alert">{t.fallo}</p>}

              <div className="contacto__pie">
                <p className="contacto__respuesta">{respuesta}</p>
                <button className={`boton contacto__enviar ${envio === 'enviando' ? 'contacto__enviar--enviando' : ''}`} type="submit" disabled={envio === 'enviando'}>
                  {envio === 'enviando' ? t.enviando : t.enviar} <span aria-hidden="true">→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contactame
