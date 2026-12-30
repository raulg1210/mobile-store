import { Link } from 'react-router'

export default function Header({ cartCount, onCartClick, children }) {
  return (
    <header className="sticky top-0 z-10 bg-white px-4 py-4 text-[13px] font-light uppercase sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-normal tracking-tight">
          Mobile Store
        </Link>
        <button type="button" onClick={onCartClick} className="uppercase hover:underline">
          Cesta ({cartCount})
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </header>
  )
}
