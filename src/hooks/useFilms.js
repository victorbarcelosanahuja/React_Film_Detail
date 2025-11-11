// src/hooks/useFilms.js
import { useEffect, useState } from 'react'

function normalizeFilm(raw) {
  return {
    id: raw.id,
    name: raw.title ?? 'Untitled',
    image: raw.image ?? raw.movie_banner ?? '',
    description: raw.description ?? 'Sin descripción'
  }
}

export default function useFilms() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const CACHE_KEY = 'ghibli_films_v1'
  const CACHE_TTL_MS = 1000 * 60 * 10 // 10 minutos

  // Guarda la cache con timestamp
  function saveCache(items) {
    const payload = {
      savedAt: Date.now(),
      items
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  }

  // Lee la cache y comprueba si aún es válida
  function loadCache() {
    const text = localStorage.getItem(CACHE_KEY)
    if (!text) return null
    try {
      const payload = JSON.parse(text)
      if (!payload.savedAt || !Array.isArray(payload.items)) return null
      const isFresh = (Date.now() - payload.savedAt) < CACHE_TTL_MS
      return isFresh ? payload.items : null
    } catch {
      return null
    }
  }

  function fetchFromAPI() {
    setLoading(true)
    setError(null)
    return fetch('https://ghibliapi.vercel.app/films')
      .then((response) => {
        if (!response.ok) throw new Error('HTTP ' + response.status)
        return response.json()
      })
      .then((data) => {
        const normalized = Array.isArray(data) ? data.map(normalizeFilm) : []
        setFilms(normalized)
        saveCache(normalized) // guardamos con TTL
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const cached = loadCache()
    if (cached) {
      setFilms(cached)
      setLoading(false)
    } else {
      fetchFromAPI()
    }
  }, [])

  function reload() {
    localStorage.removeItem(CACHE_KEY)
    return fetchFromAPI()
  }

  return { films, loading, error, reload }
}
