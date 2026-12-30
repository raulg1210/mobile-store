// El API mezcla textos, listas y vacíos. Aquí se convierten a una forma única para las pantallas.
const toText = (value) => [value].flat().filter(Boolean).join(', ')

const toPrice = (value) => (value ? Number(value) : null)

export function toProductSummary({ id, brand, model, price, imgUrl }) {
  return { id, brand, model, price: toPrice(price), imgUrl }
}

export function toProductDetail(raw) {
  return {
    ...toProductSummary(raw),
    cpu: toText(raw.cpu),
    ram: toText(raw.ram),
    os: toText(raw.os),
    // El API trae estos dos campos cruzados: displaySize son píxeles y displayResolution, pulgadas.
    screenResolution: toText(raw.displaySize),
    screenSize: toText(raw.displayResolution),
    battery: toText(raw.battery),
    primaryCamera: toText(raw.primaryCamera),
    secondaryCamera: toText(raw.secondaryCmera),
    dimensions: toText(raw.dimentions),
    weight: toText(raw.weight),
    options: {
      colors: raw.options?.colors ?? [],
      storages: raw.options?.storages ?? [],
    },
  }
}
