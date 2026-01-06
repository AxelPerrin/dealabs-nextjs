import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const next = searchParams.get('next') || '/'

  if (token_hash && type) {
    const supabase = await createClient()

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    })

    if (!error) {
      // Redirection selon le type
      if (type === 'recovery') {
        // Mot de passe oublie : rediriger vers la page de reset
        return NextResponse.redirect(new URL('/auth/reset-password', request.url))
      }
      // Confirmation email : rediriger vers la page d'accueil ou next
      return NextResponse.redirect(new URL(next, request.url))
    }
  }

  // En cas d'erreur, rediriger vers une page d'erreur
  return NextResponse.redirect(new URL('/auth/error', request.url))
}
