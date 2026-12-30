// La página pedida llega de la dirección: se corrige si no es válida.
export function paginate(all, requested, size) {
  if (size === Infinity) return { items: all, page: 1, pageCount: 1 }

  const pageCount = Math.max(1, Math.ceil(all.length / size))
  const number = Number(requested)
  const page = Number.isInteger(number) && number > 1 ? Math.min(number, pageCount) : 1
  return { items: all.slice((page - 1) * size, page * size), page, pageCount }
}
