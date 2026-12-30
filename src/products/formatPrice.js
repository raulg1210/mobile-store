// El API no indica la moneda: se asumen euros.
const euros = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
})

export const formatPrice = (price) =>
  price === null ? 'Precio no disponible' : euros.format(price)
