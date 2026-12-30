// Botones de opción nativos con aspecto de recuadro: funcionan con teclado sin código extra.
export default function OptionSelector({ label, options, selected, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-2 text-neutral-500 uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ code, name }) => (
          <label
            key={code}
            className="cursor-pointer border border-neutral-300 px-4 py-2 uppercase has-checked:border-black has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name={label}
              value={code}
              checked={code === selected}
              onChange={() => onSelect(code)}
              className="sr-only"
            />
            {name.trim() || 'Sin especificar'}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
