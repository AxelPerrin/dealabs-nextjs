'use server'

import { createClient } from '@/lib/supabase/server'

export async function uploadImage(file) {
  const supabase = await createClient()
  
  // Verifier l'utilisateur connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { error: 'Tu dois etre connecte pour uploader une image.' }
  }
  
  // Verifier le type de fichier
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowedTypes.includes(file.type)) {
    return { error: 'Format d\'image non supporte.' }
  }
  
  // Verifier la taille (5 Mo max)
  if (file.size > 5 * 1024 * 1024) {
    return { error: 'L\'image ne doit pas depasser 5 Mo.' }
  }
  
  // Generer un nom de fichier unique
  const extension = file.name.split('.').pop()
  const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${extension}`
  
  // Convertir le fichier en ArrayBuffer
  const arrayBuffer = await file.arrayBuffer()
  const buffer = new Uint8Array(arrayBuffer)
  
  // Uploader le fichier
  const { error: uploadError } = await supabase.storage
    .from('deal-images')
    .upload(fileName, buffer, {
      contentType: file.type,
      upsert: false,
    })
  
  if (uploadError) {
    console.error('Erreur upload:', uploadError)
    return { error: 'Erreur lors de l\'upload de l\'image.' }
  }
  
  // Recuperer l'URL publique
  const { data: { publicUrl } } = supabase.storage
    .from('deal-images')
    .getPublicUrl(fileName)
  
  return { url: publicUrl }
}

export async function createDeal(formData) {
  const supabase = await createClient()
  
  // Verifier l'utilisateur connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { error: 'Tu dois etre connecte pour publier un deal.' }
  }
  
  // Recuperer les donnees du formulaire
  const title = formData.get('title')
  const description = formData.get('description')
  const price = parseFloat(formData.get('price'))
  const original_price = formData.get('original_price') 
    ? parseFloat(formData.get('original_price')) 
    : null
  const link = formData.get('link')
  const image_url = formData.get('image_url') || null
  
  // Validation
  if (!title || title.length < 5) {
    return { error: 'Le titre doit contenir au moins 5 caracteres.' }
  }
  
  if (!description || description.length < 10) {
    return { error: 'La description doit contenir au moins 10 caracteres.' }
  }
  
  if (isNaN(price) || price < 0) {
    return { error: 'Le prix doit etre un nombre positif.' }
  }
  
  if (original_price !== null && original_price <= price) {
    return { error: 'Le prix original doit etre superieur au prix actuel.' }
  }
  
  if (!link || !isValidUrl(link)) {
    return { error: 'Le lien doit etre une URL valide.' }
  }
  
  if (image_url && !isValidUrl(image_url)) {
    return { error: 'L\'URL de l\'image n\'est pas valide.' }
  }
  
  // Inserer le deal
  const { data, error } = await supabase
    .from('deals')
    .insert({
      title,
      description,
      price,
      original_price,
      link,
      image_url,
      user_id: user.id,
      score: 0,
    })
    .select('id')
    .single()
  
  if (error) {
    console.error('Erreur creation deal:', error)
    return { error: 'Erreur lors de la creation du deal.' }
  }
  
  return { success: true, dealId: data.id }
}

function isValidUrl(string) {
  try {
    new URL(string)
    return true
  } catch {
    return false
  }
}
