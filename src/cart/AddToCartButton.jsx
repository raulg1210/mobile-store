import { useAddToCart } from './useAddToCart'

export default function AddToCartButton({ selection }) {
  const { add, status } = useAddToCart()
  const adding = status === 'adding'

  return (
    <div>
      <button
        type="button"
        onClick={() => add(selection)}
        disabled={adding}
        className="w-full border border-black bg-black py-3 text-white uppercase disabled:opacity-50"
      >
        {adding ? 'Añadiendo…' : 'Añadir'}
      </button>
      {status === 'added' && (
        <p role="status" className="mt-3">
          Añadido a la cesta
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-3">
          No se ha podido añadir. Inténtalo de nuevo.
        </p>
      )}
    </div>
  )
}
