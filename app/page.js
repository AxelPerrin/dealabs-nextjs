import { createClient } from '@/lib/supabase/server'
import { DealCard } from '@/app/components/DealCard'
import Link from 'next/link'

export default async function Home() {
  const supabase = await createClient()

  // Recuperer les deals avec les informations du profil
  const { data: deals, error } = await supabase
    .from('deals')
    .select(`
      *,
      profiles (
        username
      )
    `)
    .order('created_at', { ascending: false })
    .limit(20)

  // Verifier si l'utilisateur est connecte
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Derniers deals</h1>
        
        {user && (
          <Link
            href="/deals/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Publier un deal
          </Link>
        )}
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md mb-6">
          Erreur lors du chargement des deals : {error.message}
        </div>
      )}

      {deals && deals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Aucun deal pour le moment.</p>
          {user && (
            <Link
              href="/deals/new"
              className="text-blue-600 hover:underline"
            >
              Sois le premier a publier un deal
            </Link>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {deals?.map((deal) => (
          <DealCard key={deal.id} deal={deal} userId={user?.id} />
        ))}
      </div>
    </div>
  )
}
