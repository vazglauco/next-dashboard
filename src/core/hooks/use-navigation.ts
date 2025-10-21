import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'

export function useNavigation() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [loadingPath, setLoadingPath] = useState<string | null>(null)

  const navigateTo = (path: string) => {
    setLoadingPath(path)
    startTransition(() => {
      router.push(path)
    })
  }

  const isNavigating = (path?: string) => {
    if (!path) return isPending
    return isPending && loadingPath === path
  }

  return {
    navigateTo,
    isNavigating,
    isPending
  }
}
