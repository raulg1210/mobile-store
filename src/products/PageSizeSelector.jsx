export default function PageSizeSelector({ options, value, onChange }) {
  if (options.length < 2) return null

  return (
    <div role="group" aria-label="Productos por página" className="flex items-center gap-3">
      <span className="text-neutral-500 uppercase">Ver</span>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-label={`Ver ${option} por página`}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className="px-1 aria-pressed:border-b aria-pressed:border-black aria-pressed:font-normal"
        >
          {option}
        </button>
      ))}
    </div>
  )
}
