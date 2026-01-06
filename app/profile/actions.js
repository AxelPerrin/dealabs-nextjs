'use server'

import { createClient } from '@/lib/supabase/server'

export async function updateProfile(formData) {
  const supabase = await createClient()
  
  // Verifier l'utilisateur connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { error: 'Non authentifie' }
  }
  
  const username = formData.get('username')
  const avatar_url = formData.get('avatar_url') || null
  
  // Verifier que le username n'est pas deja pris par un autre utilisateur
  const { data: existingUser } = await supabase
    .from('profiles')
    .select('id')
    .eq('username', username)
    .neq('id', user.id)
    .single()
  
  if (existingUser) {
    return { error: 'Ce nom d\'utilisateur est deja pris.' }
  }
  
  // Mettre a jour le profil
  const { error } = await supabase
    .from('profiles')
    .update({
      username,
      avatar_url,
    })
    .eq('id', user.id)
  
  if (error) {
    return { error: error.message }
  }
  
  return { success: 'Profil mis a jour avec succes.' }
}
