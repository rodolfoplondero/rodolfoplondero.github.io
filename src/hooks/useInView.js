import { useEffect, useRef, useState } from 'react'

const SHOW_RATIO = 0.15

// Shows the element once enough of it is on screen, and hides it, to replay the
// animation, only when it is entirely below the screen. An element that starts
// above the screen always stays visible: its last part can still be in view, and
// in a tall element that part can hold a button yet be under SHOW_RATIO.
export function nextInView({ isIntersecting, intersectionRatio, boundingClientRect }, inView) {
  if (intersectionRatio >= SHOW_RATIO || boundingClientRect.top < 0) return true
  return isIntersecting && inView
}

export default function useInView(options) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        setInView((current) => nextInView(entry, current))
      },
      { threshold: [0, SHOW_RATIO], rootMargin: '0px 0px -80px 0px', ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return [ref, inView]
}
