export function FormMessage({ message }) {
  if (!message) return null

  const isError = message.type === 'error'

  return (
    <div
      className={`p-4 rounded-md mb-4 ${
        isError ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
      }`}
    >
      {message.text}
    </div>
  )
}
