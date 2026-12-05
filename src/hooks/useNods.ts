import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

interface UseNodsResult {
  count: number
  loading: boolean
  sendNod: (recipientId: string) => Promise<{ error: string | null }>
  subscribeToNods: (recipientId: string, onNod: () => void) => () => void
}

export function useNods(): UseNodsResult {
  const [count, setCount] = useState(0)
  const [loading]         = useState(false)

  const sendNod = useCallback(async (recipientId: string) => {
    const { error } = await supabase
      .from('nods')
      .insert({ recipient_id: recipientId })

    return { error: error?.message ?? null }
  }, [])

  const subscribeToNods = useCallback(
    (recipientId: string, onNod: () => void) => {
      const channel = supabase
        .channel(`nods:${recipientId}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'nods',
            filter: `recipient_id=eq.${recipientId}`,
          },
          () => {
            onNod()
            setCount(c => c + 1)
          }
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    },
    []
  )

  return { count, loading, sendNod, subscribeToNods }
}

// ── Hook for fetching nod count (owner only) ──────────────────
export function useMyNods(profileId: string | undefined) {
  const [count, setCount]     = useState<number>(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!profileId) { setLoading(false); return }

    setLoading(true)

    supabase
      .from('nods')
      .select('id', { count: 'exact', head: true })
      .eq('recipient_id', profileId)
      .then(({ count: c }) => {
        setCount(c ?? 0)
        setLoading(false)
      })
  }, [profileId])

  return { count, setCount, loading }
}
