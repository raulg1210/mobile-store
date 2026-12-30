export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Buscar por marca o modelo"
      placeholder="Buscar por marca o modelo"
      className="w-full border-b border-neutral-300 py-2 outline-none placeholder:uppercase focus:border-black sm:w-80"
    />
  )
}
