export default function PaginationControls({ page, pageCount, onPage }) {
  if (pageCount < 2) return null

  const button = 'uppercase enabled:hover:underline disabled:text-neutral-300'

  return (
    <nav aria-label="Paginación" className="mt-12 flex items-center justify-center gap-8">
      <button
        type="button"
        className={button}
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
      >
        Anterior
      </button>
      <p className="uppercase">
        Página {page} de {pageCount}
      </p>
      <button
        type="button"
        className={button}
        disabled={page === pageCount}
        onClick={() => onPage(page + 1)}
      >
        Siguiente
      </button>
    </nav>
  )
}
