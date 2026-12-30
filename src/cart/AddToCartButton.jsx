import { useContext } from 'react'
import { OpenCartContext } from './openCartContext'
import { useAddToCart } from './useAddToCart'

export default function AddToCartButton({ product }) {
  const openCart = useContext(OpenCartContext)
  const { add, status } = useAddToCart(() => openCart({ justAdded: true }))
  const adding = status === 'adding'

  return (
    <div>
      <button
        type="button"
        onClick={() => !adding && add(product)}
        // Sin `disabled`: el botón perdería el foco y el panel no podría devolvérselo.
        aria-disabled={adding}
        className="w-full border border-black bg-black py-3 text-white uppercase aria-disabled:opacity-50"
      >
        {adding ? 'Añadiendo…' : 'Añadir'}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-3">
          No se ha podido añadir. Inténtalo de nuevo.
        </p>
      )}
    </div>
  )
}
