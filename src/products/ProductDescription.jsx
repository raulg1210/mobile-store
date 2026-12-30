import { formatPrice } from './formatPrice'

const ATTRIBUTES = [
  ['CPU', (product) => product.cpu],
  ['RAM', (product) => product.ram],
  ['Sistema operativo', (product) => product.os],
  ['Resolución de pantalla', (product) => product.screenResolution],
  ['Tamaño de pantalla', (product) => product.screenSize],
  ['Batería', (product) => product.battery],
  ['Cámara principal', (product) => product.primaryCamera],
  ['Cámara frontal', (product) => product.secondaryCamera],
  ['Dimensiones', (product) => product.dimensions],
  ['Peso', (product) => product.weight && `${product.weight} g`],
]

export default function ProductDescription({ product }) {
  return (
    <section aria-label="Descripción">
      <h1 className="text-lg uppercase">
        {product.brand} {product.model}
      </h1>
      <p className="mt-1">{formatPrice(product.price)}</p>
      <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
        {ATTRIBUTES.map(([term, read]) => (
          <div key={term} className="grid grid-cols-2 gap-4 py-2">
            <dt className="text-neutral-500 uppercase">{term}</dt>
            <dd>{read(product) || 'No disponible'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
