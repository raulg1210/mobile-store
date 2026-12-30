import { useState } from 'react'
import AddToCartButton from '../cart/AddToCartButton'
import OptionSelector from './OptionSelector'

export default function ProductActions({ product }) {
  const { colors, storages } = product.options
  // La primera opción queda marcada, también cuando es la única.
  const [storageCode, setStorageCode] = useState(storages[0]?.code)
  const [colorCode, setColorCode] = useState(colors[0]?.code)

  const { id, brand, model, price, imgUrl } = product
  const nameOf = (options, code) => options.find((option) => option.code === code)?.name.trim()
  // Lo que se envía al API y lo que necesita la cesta para mostrarlo.
  const selected = {
    id,
    brand,
    model,
    price,
    imgUrl,
    colorCode,
    storageCode,
    colorName: nameOf(colors, colorCode),
    storageName: nameOf(storages, storageCode),
  }

  return (
    <section aria-label="Acciones" className="mt-8 space-y-6">
      <OptionSelector
        label="Almacenamiento"
        options={storages}
        selected={storageCode}
        onSelect={setStorageCode}
      />
      <OptionSelector label="Color" options={colors} selected={colorCode} onSelect={setColorCode} />
      <AddToCartButton product={selected} />
    </section>
  )
}
