// La página pedida llega de la dirección: se corrige si no es válida.
export function paginate(all, requested, size) {
  const pageCount = Math.max(1, Math.ceil(all.length / size))
  const number = Number(requested)
  const page = Number.isInteger(number) && number > 1 ? Math.min(number, pageCount) : 1
  return { items: all.slice((page - 1) * size, page * size), page, pageCount }
}
