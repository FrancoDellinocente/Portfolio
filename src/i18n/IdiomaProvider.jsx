/* eslint-disable react/prop-types */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { IdiomaContext } from './idioma'
import { idiomaInicial, guardarIdioma } from '../utils/preferencias'

// Guarda el idioma elegido y lo refleja en <html lang>, para lectores de pantalla y buscadores
const IdiomaProvider = ({ children }) => {
  const [idioma, setIdioma] = useState(idiomaInicial)

  useEffect(() => {
    document.documentElement.lang = idioma
  }, [idioma])

  const cambiarIdioma = useCallback((nuevo) => {
    setIdioma(nuevo)
    guardarIdioma(nuevo)
  }, [])

  const valor = useMemo(() => ({ idioma, cambiarIdioma }), [idioma, cambiarIdioma])

  return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>
}

export default IdiomaProvider
