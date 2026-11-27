// Ilustración del módulo de plantillas PDF: una factura dibujada con líneas y un bloque en edición
import { useIdioma } from '../../i18n/idioma'

const FILAS = [92, 80, 68, 56]

const TEXTOS = {
  es: {
    hoja: 'Factura con un bloque de la plantilla en edición',
    bloque: 'Bloque editable',
    nota: 'Ilustración: una factura con un bloque de la plantilla en edición.',
  },
  en: {
    hoja: 'Invoice with a template block being edited',
    bloque: 'Editable block',
    nota: 'Illustration: an invoice with a template block being edited.',
  },
}

const IlustracionPlantilla = () => {
  const t = TEXTOS[useIdioma().idioma]
  return (
  <figure className="plantilla">
    <div className="plantilla__hoja" role="img" aria-label={t.hoja}>
      <div className="plantilla__cabecera">
        <div className="plantilla__logo"><i /><i style={{ width: '70%' }} /></div>
        <div className="plantilla__datos"><i style={{ width: '100%' }} /><i style={{ width: '80%' }} /><i style={{ width: '60%' }} /></div>
      </div>
      <i className="plantilla__titulo" />
      <div className="plantilla__tabla">
        {FILAS.map((largo) => (
          <div key={largo} className="plantilla__fila"><i style={{ width: `${largo}%` }} /><i /><i className="plantilla__oscura" /></div>
        ))}
      </div>
      <div className="plantilla__total"><i style={{ width: '30%' }} /><i className="plantilla__oscura" style={{ width: '40%', height: 7 }} /></div>
      <div className="plantilla__edicion"><span>{t.bloque}</span></div>
    </div>
    <figcaption className="caso__nota">{t.nota}</figcaption>
  </figure>
  )
}

export default IlustracionPlantilla
