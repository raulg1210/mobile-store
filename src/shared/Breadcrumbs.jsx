import { Link } from 'react-router'

// El último elemento es la página actual; los anteriores son enlaces.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap gap-2">
        {items.map(({ label, to }, index) => (
          <li key={label} className="flex gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <Link to={to} className="text-neutral-500 hover:text-black">
                {label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
