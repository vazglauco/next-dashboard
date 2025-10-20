'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function NavigationProgress() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let progressInterval: NodeJS.Timeout

    const startLoading = () => {
      setLoading(true)
      setProgress(0)
      
      // Simula progresso
      progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) return prev
          return prev + Math.random() * 30
        })
      }, 100)

      // Para o loading após um tempo
      timeout = setTimeout(() => {
        setProgress(100)
        setTimeout(() => {
          setLoading(false)
          setProgress(0)
        }, 200)
      }, 500)
    }

    // Detecta mudança de rota
    const handleRouteChange = () => {
      startLoading()
    }

    // Como não temos acesso direto aos eventos de rota no App Router,
    // vamos usar a mudança do pathname como proxy
    let previousPath = pathname
    
    const checkPathChange = () => {
      if (pathname !== previousPath) {
        previousPath = pathname
        handleRouteChange()
      }
    }

    checkPathChange()

    return () => {
      clearTimeout(timeout)
      clearInterval(progressInterval)
    }
  }, [pathname])

  if (!loading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-linear-to-r from-blue-500 to-purple-600 animate-pulse">
      <div 
        className="h-full bg-linear-to-r from-blue-600 to-purple-700 transition-all duration-300 ease-out rounded-r"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}