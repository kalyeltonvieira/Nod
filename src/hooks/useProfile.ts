import { useState, useEffect } from 'react'
import { supabase, type Profile } from '../lib/supabase'

interface UseProfileResult {
  profile: Profile | null
  loading: boolean
  notFound: boolean
}

export function useProfile(username: string): UseProfileResult {
  const [profile, setProfile]   = useState<Profile | null>(null)
  const [loading, setLoading]   = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!username) return

    setLoading(true)
    setNotFound(false)

    supabase
      .from('profiles')
      .select('*')
      .eq('username', username.toLowerCase())
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          setNotFound(true)
          setProfile(null)
        } else {
          setProfile(data)
        }
        setLoading(false)
      })
  }, [username])

  return { profile, loading, notFound }
}
