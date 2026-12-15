import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Jumps to the top of the page every time the page changes.
   (The browser's Back button still returns you to where you were.) */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
