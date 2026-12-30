import { Link, useLocation } from 'react-router'
import { formatPrice } from './formatPrice'

export default function ProductCard({ product: { id, brand, model, price, imgUrl } }) {
  const { search } = useLocation()

  return (
    <Link to={`/product/${id}`} state={{ listSearch: search }} className="group block">
      <img
        src={imgUrl}
        alt=""
        loading="lazy"
        className="aspect-square w-full object-contain p-6 transition-transform group-hover:scale-105"
      />
      <div className="mt-3">
        <p className="uppercase">{brand}</p>
        <h2 className="uppercase">{model}</h2>
        <p className="mt-1 text-neutral-600">{formatPrice(price)}</p>
      </div>
    </Link>
  )
}
