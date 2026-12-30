// Ignora mayúsculas y acentos.
const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

// Todas las palabras escritas deben aparecer en «marca modelo», en cualquier orden.
export function filterProducts(products, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean)

  return products.filter(({ brand, model }) => {
    const name = normalize(`${brand} ${model}`)
    return words.every((word) => name.includes(word))
  })
}
