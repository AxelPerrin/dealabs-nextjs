import Link from 'next/link'

export default function AuthErrorPage() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md text-center">
      <h1 className="text-2xl font-bold mb-4 text-red-600">Erreur</h1>
      
      <p className="text-gray-600 mb-6">
        Le lien de confirmation est invalide ou a expire.
      </p>
      
      <div className="space-y-2">
        <p>
          <Link href="/auth/register" className="text-blue-600 hover:underline">
            S'inscrire a nouveau
          </Link>
        </p>
        <p>
          <Link href="/auth/login" className="text-blue-600 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  )
}
