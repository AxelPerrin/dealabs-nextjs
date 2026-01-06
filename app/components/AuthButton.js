import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { signOut } from '@/app/auth/actions'

export async function AuthButton() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <div className="flex gap-4">
        <Link href="/auth/login" className="px-4 py-2 text-gray-700 hover:text-gray-900">
          Connexion
        </Link>
        <Link href="/auth/register" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Inscription
        </Link>
      </div>
    )
  }

  // Recuperer le profil pour l'avatar
  const { data: profile } = await supabase
    .from('profiles')
    .select('username, avatar_url')
    .eq('id', user.id)
    .single()

  return (
    <div className="flex items-center gap-4">
      <Link href="/profile" className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
        {profile?.avatar_url && (
          <img
            src={profile.avatar_url}
            alt="Avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
        )}
        <span>{profile?.username || user.email}</span>
      </Link>
      <form action={signOut}>
        <button type="submit" className="px-4 py-2 text-gray-700 hover:text-gray-900">
          Deconnexion
        </button>
      </form>
    </div>
  )
}
