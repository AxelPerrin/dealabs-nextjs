import Link from 'next/link'
import { VoteButtons } from './VoteButtons'

export function DealCard({ deal, userId }) {
  const discount = deal.original_price
    ? Math.round((1 - deal.price / deal.original_price) * 100)
    : null

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex">
        <div className="p-4 flex items-center">
          <VoteButtons
            dealId={deal.id}
            initialScore={deal.score}
            userId={userId}
          />
        </div>

        <div className="flex-1">
          <Link href={`/deals/${deal.id}`}>
            {deal.image_url ? (
              <img
                src={deal.image_url}
                alt={deal.title}
                className="w-full h-40 object-cover"
              />
            ) : (
              <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Pas d'image</span>
              </div>
            )}
          </Link>

          <div className="p-4">
            <Link href={`/deals/${deal.id}`}>
              <h2 className="text-lg font-semibold text-gray-900 hover:text-blue-600 line-clamp-2 mb-2">
                {deal.title}
              </h2>
            </Link>

            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {deal.description}
            </p>

            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-red-600">
                {deal.price.toFixed(2)} EUR
              </span>
              
              {deal.original_price && (
                <>
                  <span className="text-sm text-gray-400 line-through">
                    {deal.original_price.toFixed(2)} EUR
                  </span>
                  <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
              <span>par {deal.profiles?.username || 'Anonyme'}</span>
              <span>{formatDate(deal.created_at)}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function formatDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now - date

  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 60) {
    return `il y a ${minutes} min`
  } else if (hours < 24) {
    return `il y a ${hours}h`
  } else if (days < 7) {
    return `il y a ${days}j`
  } else {
    return date.toLocaleDateString('fr-FR')
  }
}
