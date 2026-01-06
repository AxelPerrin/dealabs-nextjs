'use client'

import { useState } from 'react'
import { updateProfile } from './actions'
import { FormMessage } from '@/app/components/FormMessage'
import { SubmitButton } from '@/app/components/SubmitButton'

export function ProfileForm({ profile }) {
  const [message, setMessage] = useState(null)

  async function handleSubmit(formData) {
    const result = await updateProfile(formData)
    
    if (result.error) {
      setMessage({ type: 'error', text: result.error })
    } else if (result.success) {
      setMessage({ type: 'success', text: result.success })
    }
  }

  return (
    <>
      <FormMessage message={message} />
      
      <form action={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
            Nom d'utilisateur
          </label>
          <input
            id="username"
            name="username"
            type="text"
            defaultValue={profile?.username || ''}
            required
            minLength={3}
            maxLength={30}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="avatar_url" className="block text-sm font-medium text-gray-700 mb-1">
            URL de l'avatar
          </label>
          <input
            id="avatar_url"
            name="avatar_url"
            type="url"
            defaultValue={profile?.avatar_url || ''}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://exemple.com/avatar.jpg"
          />
          <p className="text-sm text-gray-500 mt-1">
            Optionnel. Entre l'URL d'une image.
          </p>
        </div>

        <SubmitButton pendingText="Enregistrement...">
          Enregistrer les modifications
        </SubmitButton>
      </form>
    </>
  )
}
