'use client'

import { useState } from 'react'
import Link from 'next/link'
import { forgotPassword } from '../actions'
import { FormMessage } from '@/app/components/FormMessage'
import { SubmitButton } from '@/app/components/SubmitButton'

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState(null)

  async function handleSubmit(formData) {
    const result = await forgotPassword(formData)
    
    if (result.error) {
      setMessage({ type: 'error', text: result.error })
    } else if (result.success) {
      setMessage({ type: 'success', text: result.success })
    }
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-2 text-center">Mot de passe oublie</h1>
      <p className="text-gray-600 text-center mb-6">
        Entre ton email pour recevoir un lien de reinitialisation.
      </p>
      
      <FormMessage message={message} />

      <form action={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="ton@email.com"
          />
        </div>

        <SubmitButton pendingText="Envoi en cours...">
          Envoyer le lien
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        <Link href="/auth/login" className="text-blue-600 hover:underline">
          Retour a la connexion
        </Link>
      </p>
    </div>
  )
}
