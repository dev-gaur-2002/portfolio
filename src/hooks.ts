import { useEffect, useRef, useState } from 'react'

export function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const handler = () => setY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return y
}

export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible] as const
}

export function useTypingEffect(texts: string[]) {
  const [display, setDisplay] = useState('')
  const state = useRef({ idx: 0, char: 0, deleting: false })

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const { idx, char, deleting } = state.current
      const current = texts[idx]

      if (!deleting) {
        state.current.char = char + 1
        setDisplay(current.slice(0, char + 1))
        if (char + 1 === current.length) {
          state.current.deleting = true
          timer = setTimeout(tick, 2400)
        } else {
          timer = setTimeout(tick, 80)
        }
      } else {
        state.current.char = char - 1
        setDisplay(current.slice(0, char - 1))
        if (char - 1 === 0) {
          state.current.deleting = false
          state.current.idx = (idx + 1) % texts.length
          timer = setTimeout(tick, 400)
        } else {
          timer = setTimeout(tick, 40)
        }
      }
    }

    timer = setTimeout(tick, 800)
    return () => clearTimeout(timer)
  }, [texts])

  return display
}
