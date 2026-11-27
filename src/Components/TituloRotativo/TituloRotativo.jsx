/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './TituloRotativo.css'
import { prefiereMenosMovimiento } from '../../utils/preferencias'

const TITULOS = ['Full Stack Developer', 'Frontend Developer', 'UI/UX Designer', 'Backend Developer']
const DURACION_CAMBIO = 800

// Título que rota debajo del nombre. Cada cambio lo hace un guión rojo que cruza el texto,
// el mismo gesto del corte del logo. El texto fijo para lectores de pantalla lista todos los títulos.
const TituloRotativo = ({ titulos = TITULOS, retraso = 2600, intervalo = 2800, className = '' }) => {
  const [indice, setIndice] = useState(0)
  const [saliente, setSaliente] = useState(null)
  const [cambios, setCambios] = useState(0)
  const anterior = useRef(0)

  useEffect(() => {
    let rotacion
    const inicio = setTimeout(() => {
      rotacion = setInterval(() => setIndice((i) => (i + 1) % titulos.length), intervalo)
    }, retraso)
    return () => {
      clearTimeout(inicio)
      clearInterval(rotacion)
    }
  }, [titulos.length, retraso, intervalo])

  // Layout effect: arma la transición antes de pintar, así el título nuevo no aparece de golpe
  useLayoutEffect(() => {
    if (anterior.current === indice) return
    const textoAnterior = titulos[anterior.current]
    anterior.current = indice
    if (prefiereMenosMovimiento()) return
    setSaliente(textoAnterior)
    setCambios((c) => c + 1)
    const fin = setTimeout(() => setSaliente(null), DURACION_CAMBIO + 20)
    return () => clearTimeout(fin)
  }, [indice, titulos])

  return (
    <p className={`titulo-rotativo ${className}`}>
      <span className="sr-only">{titulos.join(', ')}</span>
      <span className="titulo-rotativo__visible" aria-hidden="true">
        {saliente && (
          <span key={`sale-${cambios}`} className="titulo-rotativo__texto titulo-rotativo__texto--sale">
            {saliente}
          </span>
        )}
        <span
          key={`entra-${cambios}`}
          className={`titulo-rotativo__texto ${saliente ? 'titulo-rotativo__texto--entra' : ''}`}
        >
          {titulos[indice]}
        </span>
        {saliente && <span key={`corte-${cambios}`} className="titulo-rotativo__corte" />}
      </span>
    </p>
  )
}

export default TituloRotativo
