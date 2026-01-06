import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ChatRoom } from './ChatRoom'

export default async function ChatPage() {
  const supabase = await createClient()
  
  // Verifier que l'utilisateur est connecte
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  // Recuperer le profil de l'utilisateur
  const { data: profile } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', user.id)
    .single()
  
  // Recuperer les derniers messages
  const { data: messages } = await supabase
    .from('messages')
    .select(`
      *,
      profiles (
        username,
        avatar_url
      )
    `)
    .order('created_at', { ascending: true })
    .limit(50)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Chat communautaire</h1>
      <ChatRoom
        initialMessages={messages || []}
        currentUser={{ id: user.id, username: profile?.username }}
      />
    </div>
  )
}
