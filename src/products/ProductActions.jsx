import { useState } from 'react'
import AddToCartButton from '../cart/AddToCartButton'
import OptionSelector from './OptionSelector'

export default function ProductActions({ product }) {
  const { colors, storages } = product.options
  // La primera opción queda marcada, también cuando es la única.
  const [storageCode, setStorageCode] = useState(storages[0]?.code)
  const [colorCode, setColorCode] = useState(colors[0]?.code)

  return (
    <section aria-label="Acciones" className="mt-8 space-y-6">
      <OptionSelector
        label="Almacenamiento"
        options={storages}
        selected={storageCode}
        onSelect={setStorageCode}
      />
      <OptionSelector label="Color" options={colors} selected={colorCode} onSelect={setColorCode} />
      <AddToCartButton selection={{ id: product.id, colorCode, storageCode }} />
    </section>
  )
}
