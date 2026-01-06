import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileForm } from './ProfileForm'

export default async function ProfilePage() {
  const supabase = await createClient()
  
  // Verifier que l'utilisateur est connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  // Recuperer le profil
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Mon Profil</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Informations du compte</h2>
        
        <div className="space-y-3">
          <div>
            <span className="text-gray-600">Email : </span>
            <span className="font-medium">{user.email}</span>
          </div>
          <div>
            <span className="text-gray-600">Compte cree le : </span>
            <span className="font-medium">
              {new Date(user.created_at).toLocaleDateString('fr-FR')}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Email confirme : </span>
            <span className="font-medium">
              {user.email_confirmed_at ? 'Oui' : 'Non'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Modifier le profil</h2>
        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
