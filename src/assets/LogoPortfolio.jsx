/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef } from 'react'
import './LogoPortfolio.css'
import { prefiereMenosMovimiento } from '../utils/preferencias'

const EASE = 'cubic-bezier(.7, 0, .2, 1)'
const DURACION_GIRO = 1100

// Animación "El guión gira": la F y la D se abren un poco, el guión da media vuelta y todo vuelve.
const girar = (svg) => {
  const guion = svg.querySelector('.logo-fd__trazo--s')
  const anims = [guion.animate(
    [{ transform: 'rotate(0deg)' }, { transform: 'rotate(0deg)', offset: .2 }, { transform: 'rotate(180deg)', offset: .75 }, { transform: 'rotate(180deg)' }],
    { duration: DURACION_GIRO, easing: EASE },
  )]
  svg.querySelectorAll('.logo-fd__trazo--f').forEach((p) => anims.push(p.animate(
    [{ strokeDashoffset: 0 }, { strokeDashoffset: .35, offset: .3 }, { strokeDashoffset: .35, offset: .65 }, { strokeDashoffset: 0 }],
    { duration: DURACION_GIRO, easing: EASE },
  )))
  svg.querySelectorAll('.logo-fd__trazo--d').forEach((p) => anims.push(p.animate(
    [{ strokeDashoffset: 0 }, { strokeDashoffset: -.35, offset: .3 }, { strokeDashoffset: -.35, offset: .65 }, { strokeDashoffset: 0 }],
    { duration: DURACION_GIRO, easing: EASE },
  )))
  return anims
}

// Trazos del logo FD (viewBox 0 0 70.5 32). `grupo`: f = F, s = guión rojo, d = D.
// `orden` escalona la animación Corte dentro de cada grupo.
const TRAZOS = [
  { d: 'M1 1H27', grupo: 'f', orden: 0 },
  { d: 'M1 16H14', grupo: 'f', orden: 1 },
  { d: 'M1 31H7', grupo: 'f', orden: 2 },
  { d: 'M32 1L21 31', grupo: 's', orden: 0 },
  { d: 'M37 1H63', grupo: 'd', orden: 0 },
  { d: 'M37 31H63', grupo: 'd', orden: 3 },
  { d: 'M56.5 11H69.5', grupo: 'd', orden: 1 },
  { d: 'M56.5 21H69.5', grupo: 'd', orden: 2 },
]

// Al achicar el logo hay que engrosar el trazo; el viewBox crece para que las puntas no se corten.
// `giro`: cada cuántos ms el guión da media vuelta (y también al pasar el mouse). Sin giro, no.
const LogoPortfolio = ({ grosor = 2, animado = true, giro = 0, className = '', ...props }) => {
  const margen = Math.max(0, (grosor - 2) / 2)
  const svgRef = useRef(null)
  const enCurso = useRef([])

  const darVuelta = useCallback(() => {
    const svg = svgRef.current
    if (!svg || prefiereMenosMovimiento() || document.hidden) return
    // No se anima si el logo está oculto (por ejemplo, el menú todavía no apareció)
    if (getComputedStyle(svg).visibility !== 'visible') return
    if (enCurso.current.some((a) => a.playState === 'running')) return
    enCurso.current = girar(svg)
  }, [])

  useEffect(() => {
    if (!giro) return
    const reloj = setInterval(darVuelta, giro)
    return () => {
      clearInterval(reloj)
      enCurso.current.forEach((a) => a.cancel())
    }
  }, [giro, darVuelta])

  return (
    <svg
      ref={svgRef}
      onMouseEnter={giro ? darVuelta : undefined}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${-margen} ${-margen} ${70.5 + 2 * margen} ${32 + 2 * margen}`}
      className={`logo-fd ${animado ? 'logo-fd--animado' : ''} ${className}`}
      role="img"
      aria-label="Logo FD"
      {...props}
    >
      {TRAZOS.map((trazo) => (
        <path
          key={trazo.d}
          className={`logo-fd__trazo logo-fd__trazo--${trazo.grupo}`}
          d={trazo.d}
          pathLength="1"
          strokeWidth={grosor}
          style={{ '--orden': trazo.orden }}
        />
      ))}
    </svg>
  )
}

export default LogoPortfolio
