import { formatPrice } from '../products/formatPrice'
import { cartStore } from './cartStore'
import { useAddToCart } from './useAddToCart'

const STEP = 'size-7 border border-neutral-300 enabled:hover:border-black disabled:text-neutral-300'

export default function CartLine({ item, onRemoved }) {
  const { add, status } = useAddToCart()
  const adding = status === 'adding'
  const name = `${item.brand} ${item.model}`

  function remove() {
    cartStore.remove(item)
    onRemoved()
  }

  return (
    <li className="flex gap-4">
      <img src={item.imgUrl} alt="" className="h-24 w-20 object-contain" />
      <div className="flex-1">
        <p className="uppercase">{name}</p>
        <p className="mt-1 text-neutral-500 uppercase">
          {[item.storageName, item.colorName].filter(Boolean).join(' · ')}
        </p>
        <p className="mt-1">{formatPrice(item.price)}</p>

        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            aria-label={`Restar una unidad de ${name}`}
            disabled={item.quantity === 1}
            onClick={() => cartStore.decrease(item)}
            className={STEP}
          >
            −
          </button>
          <span className="min-w-6 text-center">{item.quantity}</span>
          <button
            type="button"
            aria-label={`Sumar una unidad de ${name}`}
            // Sumar es añadir: se envía al API como desde el detalle.
            aria-disabled={adding}
            onClick={() => !adding && add(item)}
            className={`${STEP} aria-disabled:opacity-50`}
          >
            +
          </button>
          <button
            type="button"
            aria-label={`Eliminar ${name}`}
            onClick={remove}
            className="ml-auto text-neutral-500 uppercase hover:underline"
          >
            Eliminar
          </button>
        </div>

        {item.quantity > 1 && item.price !== null && (
          <p className="mt-2 text-right">{formatPrice(item.price * item.quantity)}</p>
        )}
        {status === 'error' && (
          <p role="alert" className="mt-2">
            No se ha podido añadir. Inténtalo de nuevo.
          </p>
        )}
      </div>
    </li>
  )
}
