import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DealForm } from './DealForm'

export default async function NewDealPage() {
  const supabase = await createClient()
  
  // Verifier que l'utilisateur est connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Publier un deal</h1>
      <DealForm />
    </div>
  )
}
