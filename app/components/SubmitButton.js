'use client'

import { useFormStatus } from 'react-dom'

export function SubmitButton({ children, pendingText = 'Chargement...' }) {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {pending ? pendingText : children}
    </button>
  )
}
