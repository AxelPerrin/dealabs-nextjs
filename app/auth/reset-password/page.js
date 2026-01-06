'use client'

import { useState } from 'react'
import { resetPassword } from '../actions'
import { FormMessage } from '@/app/components/FormMessage'
import { SubmitButton } from '@/app/components/SubmitButton'

export default function ResetPasswordPage() {
  const [message, setMessage] = useState(null)

  async function handleSubmit(formData) {
    const result = await resetPassword(formData)
    
    // resetPassword redirige en cas de succes
    if (result?.error) {
      setMessage({ type: 'error', text: result.error })
    }
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-2 text-center">Nouveau mot de passe</h1>
      <p className="text-gray-600 text-center mb-6">
        Choisis ton nouveau mot de passe.
      </p>
      
      <FormMessage message={message} />

      <form action={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Nouveau mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Minimum 6 caracteres"
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
            Confirmer le mot de passe
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            minLength={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Repete le mot de passe"
          />
        </div>

        <SubmitButton pendingText="Modification en cours...">
          Modifier le mot de passe
        </SubmitButton>
      </form>
    </div>
  )
}
