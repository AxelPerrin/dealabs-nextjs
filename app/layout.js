import './globals.css'
import { AuthButton } from '@/app/components/AuthButton'
import Link from 'next/link'

export const metadata = {
  title: 'Dealabs Next.js',
  description: 'Clone de Dealabs avec Next.js et Supabase',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="border-b">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <Link href="/" className="text-xl font-bold">
                Dealabs
              </Link>
              <Link href="/chat" className="text-gray-600 hover:text-gray-900">
                Chat
              </Link>
            </div>
            <AuthButton />
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
