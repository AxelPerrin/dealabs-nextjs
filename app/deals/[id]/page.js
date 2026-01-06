import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { VoteButtons } from '@/app/components/VoteButtons'

export default async function DealPage({ params }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: deal, error } = await supabase
    .from('deals')
    .select(`
      *,
      profiles (
        id,
        username,
        avatar_url
      )
    `)
    .eq('id', id)
    .single()

  if (error || !deal) {
    notFound()
  }

  const { data: { user } } = await supabase.auth.getUser()

  const discount = deal.original_price
    ? Math.round((1 - deal.price / deal.original_price) * 100)
    : null

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
        Retour aux deals
      </Link>

      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex">
          <div className="p-6 flex items-start">
            <VoteButtons
              dealId={deal.id}
              initialScore={deal.score}
              userId={user?.id}
            />
          </div>

          <div className="flex-1">
            {deal.image_url && (
              <img
                src={deal.image_url}
                alt={deal.title}
                className="w-full h-64 md:h-96 object-cover"
              />
            )}

            <div className="p-6">
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{deal.title}</h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-red-600">
                  {deal.price.toFixed(2)} EUR
                </span>
                
                {deal.original_price && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      {deal.original_price.toFixed(2)} EUR
                    </span>
                    <span className="text-lg font-medium text-green-600 bg-green-100 px-3 py-1 rounded">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>

              <div className="prose max-w-none mb-6">
                <p className="text-gray-700 whitespace-pre-wrap">{deal.description}</p>
              </div>

              <a
                href={deal.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 mb-6"
              >
                Voir l'offre
              </a>

              <div className="border-t pt-4 flex items-center gap-3">
                {deal.profiles?.avatar_url && (
                  <img
                    src={deal.profiles.avatar_url}
                    alt={deal.profiles.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-medium">{deal.profiles?.username || 'Anonyme'}</p>
                  <p className="text-sm text-gray-500">
                    Publie le {new Date(deal.created_at).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
