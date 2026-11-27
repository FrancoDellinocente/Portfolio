import { createContext, useContext, useMemo } from 'react'

// Idiomas del sitio: español e inglés. Ver DESIGN.md, sección 18.
//
// Contenido (src/data): cada texto traducible se escribe con tx('español', 'english').
// Los componentes lo reciben ya resuelto con useTraducido(DATOS).
// Textos de la interfaz: cada componente tiene un diccionario { es: {...}, en: {...} }
// y toma el que corresponde con useIdioma().

export const IDIOMAS = ['es', 'en']

export const tx = (es, en) => ({ es, en })

export const IdiomaContext = createContext({ idioma: 'es', cambiarIdioma: () => {} })

export const useIdioma = () => useContext(IdiomaContext)

const esBilingue = (valor) =>
  valor !== null &&
  typeof valor === 'object' &&
  !Array.isArray(valor) &&
  Object.keys(valor).length === 2 &&
  'es' in valor &&
  'en' in valor

const esObjetoPlano = (valor) =>
  valor !== null && typeof valor === 'object' && Object.getPrototypeOf(valor) === Object.prototype

// Recorre los datos y reemplaza cada tx(...) por el texto del idioma pedido
export const traducir = (valor, idioma) => {
  if (Array.isArray(valor)) return valor.map((item) => traducir(item, idioma))
  if (esBilingue(valor)) return valor[idioma]
  if (esObjetoPlano(valor)) {
    return Object.fromEntries(Object.entries(valor).map(([clave, item]) => [clave, traducir(item, idioma)]))
  }
  return valor
}

export const useTraducido = (datos) => {
  const { idioma } = useIdioma()
  return useMemo(() => traducir(datos, idioma), [datos, idioma])
}
