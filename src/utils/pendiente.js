// Marca de contenido que todavía falta. En el sitio se muestra como un recuadro punteado
// (componente Pendiente) hasta que se reemplaza por el texto o el link real.
export const pendiente = (descripcion) => ({ pendiente: descripcion })

export const esPendiente = (valor) =>
  typeof valor === 'object' && valor !== null && 'pendiente' in valor
