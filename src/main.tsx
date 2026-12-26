import { useEffect, useRef, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { cancelFrame, frame } from 'framer-motion'
import { ReactLenis } from 'lenis/react'
import type { LenisRef } from 'lenis/react'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.tsx'

function SmoothScrollRoot() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp)
    }

    frame.update(update, true)
    return () => cancelFrame(update)
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}
    >
      <App />
    </ReactLenis>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmoothScrollRoot />
  </StrictMode>,
)
