'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signIn } from '../actions'
import { FormMessage } from '@/app/components/FormMessage'
import { SubmitButton } from '@/app/components/SubmitButton'

export default function LoginPage() {
  const [message, setMessage] = useState(null)

  async function handleSubmit(formData) {
    const result = await signIn(formData)
    
    // signIn redirige en cas de succes, donc on n'arrive ici qu'en cas d'erreur
    if (result?.error) {
      setMessage({ type: 'error', text: result.error })
    }
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center">Connexion</h1>
      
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

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ton mot de passe"
          />
        </div>

        <SubmitButton pendingText="Connexion en cours...">
          Se connecter
        </SubmitButton>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600 space-y-2">
        <p>
          <Link href="/auth/forgot-password" className="text-blue-600 hover:underline">
            Mot de passe oublie ?
          </Link>
        </p>
        <p>
          Pas encore de compte ?{' '}
          <Link href="/auth/register" className="text-blue-600 hover:underline">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  )
}
