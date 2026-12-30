export default function LoadError({ message, onRetry }) {
  return (
    <div role="alert">
      <p>{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 border border-black px-6 py-2 uppercase"
      >
        Reintentar
      </button>
    </div>
  )
}
