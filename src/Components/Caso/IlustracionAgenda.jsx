import { useState } from 'react'
import { useIdioma } from '../../i18n/idioma'

const TEXTOS = {
  es: {
    reunion: 'Reunión cliente',
    revision: 'Revisión',
    almuerzo: 'Almuerzo',
    soporte: 'Soporte',
    proyecto: 'Proyecto',
    volver: 'Volver a ver el conflicto',
    resolver: 'Resolver conflicto',
    resuelto: <><b>Resuelto:</b> Revisión pasó al primer hueco libre, de 11:00 a 12:30.</>,
    conflicto: <><b className="agenda__alerta">1 conflicto:</b> Revisión se superpone con Reunión cliente.</>,
    nota: 'Ilustración interactiva. Puede reemplazarse por una captura o un video del módulo.',
  },
  en: {
    reunion: 'Client meeting',
    revision: 'Review',
    almuerzo: 'Lunch',
    soporte: 'Support',
    proyecto: 'Project',
    volver: 'See the conflict again',
    resolver: 'Resolve conflict',
    resuelto: <><b>Resolved:</b> Review moved to the first free slot, from 11:00 to 12:30.</>,
    conflicto: <><b className="agenda__alerta">1 conflict:</b> Review overlaps with Client meeting.</>,
    nota: 'Interactive illustration. It can be replaced with a screenshot or video of the module.',
  },
}

// Ilustración interactiva del módulo de conflictos de agenda: dos compromisos se superponen,
// el guión rojo marca el choque y "Resolver" mueve uno al primer hueco libre.
const INICIO = 8
const HORAS = [8, 10, 12, 14, 16]
const posicion = (desde, hasta) => ({
  '--desde': `${((desde - INICIO) / 8) * 100}%`,
  '--ancho': `${((hasta - desde) / 8) * 100}%`,
})

const IlustracionAgenda = () => {
  const [resuelto, setResuelto] = useState(false)
  const t = TEXTOS[useIdioma().idioma]

  return (
    <figure className="agenda">
      <div className={`agenda__grilla ${resuelto ? '' : 'agenda__grilla--conflicto'}`}>
        <div className="agenda__fila">
          <span />
          <div className="agenda__horas">{HORAS.map((h) => <span key={h}>{h}:00</span>)}</div>
        </div>
        <div className="agenda__fila">
          <span className="agenda__persona">Ana</span>
          <div className="agenda__pista">
            <span className="agenda__bloque agenda__bloque--arriba" style={posicion(9, 11)}>{t.reunion}</span>
            <span className="agenda__bloque agenda__bloque--abajo" style={resuelto ? posicion(11, 12.5) : posicion(10, 11.5)}>{t.revision}</span>
            <span className="agenda__bloque agenda__bloque--suave" style={posicion(13, 14)}>{t.almuerzo}</span>
            <span className="agenda__choque" style={posicion(10, 11)} aria-hidden="true" />
          </div>
        </div>
        <div className="agenda__fila">
          <span className="agenda__persona">Marcos</span>
          <div className="agenda__pista">
            <span className="agenda__bloque agenda__bloque--suave" style={posicion(8.5, 10)}>{t.soporte}</span>
            <span className="agenda__bloque" style={posicion(11, 13)}>{t.proyecto}</span>
          </div>
        </div>
      </div>
      <div className="agenda__acciones">
        <button type="button" className="boton" onClick={() => setResuelto((r) => !r)}>
          {resuelto ? t.volver : t.resolver} <span aria-hidden="true">{resuelto ? '↺' : '→'}</span>
        </button>
        <p className="agenda__estado" aria-live="polite">
          {resuelto ? t.resuelto : t.conflicto}
        </p>
      </div>
      <figcaption className="caso__nota">{t.nota}</figcaption>
    </figure>
  )
}

export default IlustracionAgenda
