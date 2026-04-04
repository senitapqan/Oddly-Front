"use client"

import { useEffect, useState } from "react"

interface Coords {
  lat: number
  lng: number
}

export function useGeolocation(timeout = 5000) {
  const [coords, setCoords] = useState<Coords | null>(null)
  const [resolved, setResolved] = useState(false)

  useEffect(() => {
    if (!navigator.geolocation) {
      setResolved(true)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setResolved(true)
      },
      () => {
        setResolved(true)
      },
      { timeout },
    )
  }, [timeout])

  return { coords, resolved }
}
