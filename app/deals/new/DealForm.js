'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createDeal, uploadImage } from './actions'
import { FormMessage } from '@/app/components/FormMessage'
import { SubmitButton } from '@/app/components/SubmitButton'

export function DealForm() {
  const [message, setMessage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const router = useRouter()

  function handleImageChange(e) {
    const file = e.target.files?.[0]
    if (file) {
      // Verification cote client
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'L\'image ne doit pas depasser 5 Mo.' })
        e.target.value = ''
        return
      }
      
      if (!file.type.startsWith('image/')) {
        setMessage({ type: 'error', text: 'Le fichier doit etre une image.' })
        e.target.value = ''
        return
      }
      
      // Apercu local
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target.result)
      reader.readAsDataURL(file)
      setMessage(null)
    } else {
      setImagePreview(null)
    }
  }

  async function handleSubmit(formData) {
    setIsUploading(true)
    
    try {
      // Si une image est selectionnee, l'uploader d'abord
      const imageFile = formData.get('image')
      let imageUrl = formData.get('image_url') || null
      
      if (imageFile && imageFile.size > 0) {
        const uploadResult = await uploadImage(imageFile)
        
        if (uploadResult.error) {
          setMessage({ type: 'error', text: uploadResult.error })
          setIsUploading(false)
          return
        }
        
        imageUrl = uploadResult.url
      }
      
      // Creer le deal avec l'URL de l'image
      formData.set('image_url', imageUrl || '')
      const result = await createDeal(formData)
      
      if (result.error) {
        setMessage({ type: 'error', text: result.error })
      } else if (result.success) {
        router.push(`/deals/${result.dealId}`)
      }
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <FormMessage message={message} />

      <form action={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Titre du deal *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            maxLength={200}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: iPhone 15 Pro 256Go a -20%"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Decris le deal en detail..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
              Prix actuel (EUR) *
            </label>
            <input
              id="price"
              name="price"
              type="number"
              required
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="99.99"
            />
          </div>

          <div>
            <label htmlFor="original_price" className="block text-sm font-medium text-gray-700 mb-1">
              Prix original (EUR)
            </label>
            <input
              id="original_price"
              name="original_price"
              type="number"
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="129.99"
            />
          </div>
        </div>

        <div>
          <label htmlFor="link" className="block text-sm font-medium text-gray-700 mb-1">
            Lien vers l'offre *
          </label>
          <input
            id="link"
            name="link"
            type="url"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image du produit
          </label>
          
          <div className="space-y-3">
            <div>
              <label htmlFor="image" className="block text-sm text-gray-600 mb-1">
                Uploader une image
              </label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Formats acceptes : JPG, PNG, WebP, GIF. Max 5 Mo.
              </p>
            </div>
            
            {imagePreview && (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Apercu"
                  className="w-full h-48 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null)
                    document.getElementById('image').value = ''
                  }}
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700"
                >
                  X
                </button>
              </div>
            )}
            
            <div className="text-center text-sm text-gray-500">ou</div>
            
            <div>
              <label htmlFor="image_url" className="block text-sm text-gray-600 mb-1">
                URL externe
              </label>
              <input
                id="image_url"
                name="image_url"
                type="url"
                disabled={!!imagePreview}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <SubmitButton pendingText={isUploading ? "Upload en cours..." : "Publication en cours..."}>
            Publier le deal
          </SubmitButton>
          
          <a href="/" className="px-4 py-2 text-gray-700 hover:text-gray-900">
            Annuler
          </a>
        </div>
      </form>
    </div>
  )
}
