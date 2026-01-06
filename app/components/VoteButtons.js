'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export function VoteButtons({ dealId, initialScore, userId }) {
  const [score, setScore] = useState(initialScore)
  const [userVote, setUserVote] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  // Recuperer le vote de l'utilisateur au chargement
  useEffect(() => {
    if (userId) {
      fetchUserVote()
    }
  }, [userId, dealId])

  async function fetchUserVote() {
    const { data } = await supabase.rpc('get_user_vote', {
      p_deal_id: dealId,
    })
    setUserVote(data)
  }

  async function handleVote(value) {
    if (!userId) {
      // Rediriger vers la page de connexion
      window.location.href = '/auth/login'
      return
    }

    if (isLoading) return

    setIsLoading(true)

    try {
      // Si l'utilisateur clique sur le meme vote, on l'annule
      const voteValue = userVote === value ? 0 : value

      const { data, error } = await supabase.rpc('handle_vote', {
        p_deal_id: dealId,
        p_vote_value: voteValue,
      })

      if (error) {
        console.error('Erreur vote:', error)
        return
      }

      if (data.success) {
        setScore(data.new_score)
        setUserVote(data.user_vote)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={() => handleVote(1)}
        disabled={isLoading}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
          userVote === 1
            ? 'bg-green-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        aria-label="Vote positif"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
        >
          <path d="M12 4l-8 8h6v8h4v-8h6z" />
        </svg>
      </button>

      <span
        className={`text-xl font-bold ${
          score > 0 ? 'text-green-600' : score < 0 ? 'text-red-600' : 'text-gray-600'
        }`}
      >
        {score >= 0 ? '+' : ''}{score}
      </span>

      <button
        onClick={() => handleVote(-1)}
        disabled={isLoading}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
          userVote === -1
            ? 'bg-red-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        aria-label="Vote negatif"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
        >
          <path d="M12 20l8-8h-6V4h-4v8H4z" />
        </svg>
      </button>
    </div>
  )
}
