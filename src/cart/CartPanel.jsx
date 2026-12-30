import { useEffect, useId, useRef } from 'react'
import { formatPrice } from '../products/formatPrice'
import { useCartCount, useCartItems } from './useCart'

// <dialog> nativo: retiene el foco, se cierra con Escape y lo devuelve al botón de origen.
export default function CartPanel({ justAdded, onClose }) {
  const dialog = useRef(null)
  const titleId = useId()
  const items = useCartItems()
  const count = useCartCount()

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  const close = () => dialog.current.close()
  const total = items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0)
  const unpriced = items.some((item) => item.price === null)
  const unknown = count - items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      // Un clic en el fondo oscurecido llega al propio diálogo.
      onClick={(event) => event.target === dialog.current && close()}
      className="cart-panel m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-white text-[13px] font-light backdrop:bg-black/30"
    >
      <div className="flex h-full flex-col px-6 py-5">
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="uppercase">
            {justAdded ? 'Añadido a la cesta' : 'Cesta'}
          </h2>
          <button type="button" aria-label="Cerrar" onClick={close} className="px-2 text-lg">
            ✕
          </button>
        </div>

        {count === 0 && <p className="mt-8">La cesta está vacía.</p>}

        <ul className="mt-6 flex-1 space-y-5 overflow-y-auto">
          {items.map((item) => (
            <li key={`${item.id}-${item.storageCode}-${item.colorCode}`} className="flex gap-4">
              <img src={item.imgUrl} alt="" className="h-24 w-20 object-contain" />
              <div>
                <p className="uppercase">
                  {item.brand} {item.model}
                </p>
                <p className="mt-1 text-neutral-500 uppercase">
                  {[item.storageName, item.colorName].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-1">{formatPrice(item.price)}</p>
                <p className="mt-1 text-neutral-500">Cantidad: {item.quantity}</p>
              </div>
            </li>
          ))}
        </ul>

        {unknown > 0 && (
          <p className="mt-4 text-neutral-500">
            {unknown === 1
              ? '1 unidad añadida antes no tiene detalle guardado.'
              : `${unknown} unidades añadidas antes no tienen detalle guardado.`}
          </p>
        )}

        {items.length > 0 && (
          <div className="mt-4 border-t border-black pt-4">
            <p className="flex justify-between uppercase">
              <span>Total</span> <span>{formatPrice(total)}</span>
            </p>
            {unpriced && (
              <p className="mt-1 text-neutral-500">Sin contar los productos sin precio.</p>
            )}
          </div>
        )}
      </div>
    </dialog>
  )
}
