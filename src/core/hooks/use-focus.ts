import { useEffect, useRef } from 'react'

interface UseFocusOptions {
  autoFocus?: boolean
  preventScroll?: boolean
}

export function useFocus<T extends HTMLElement = HTMLElement>({
  autoFocus = false,
  preventScroll = false,
}: UseFocusOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (autoFocus && ref.current) {
      ref.current.focus({ preventScroll })
    }
  }, [autoFocus, preventScroll])

  const focus = () => {
    if (ref.current) {
      ref.current.focus({ preventScroll })
    }
  }

  return { ref, focus }
}

export function useFocusTrap<T extends HTMLElement = HTMLElement>() {
  const containerRef = useRef<T>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus()
          e.preventDefault()
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement?.focus()
          e.preventDefault()
        }
      }
    }

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const closeButton = container.querySelector('[data-close]') as HTMLElement
        closeButton?.click()
      }
    }

    container.addEventListener('keydown', handleTabKey)
    container.addEventListener('keydown', handleEscapeKey)

    // Focus first element on mount
    firstElement?.focus()

    return () => {
      container.removeEventListener('keydown', handleTabKey)
      container.removeEventListener('keydown', handleEscapeKey)
    }
  }, [])

  return containerRef
}
