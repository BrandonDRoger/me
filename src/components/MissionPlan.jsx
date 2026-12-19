import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../LanguageContext'

const spaceTheme = {
  '--paper': 'transparent',
  '--panel': '#0e0f1c',
  '--floor': '#14162a',
  '--line': 'rgba(139, 124, 248, 0.4)',
  '--ink': '#e8ecf8',
  '--ink-2': '#9aa3c0',
  '--acc': '#5ee6ff',
}

const spaceOverrides = `
  .acts button[aria-selected="true"],
  .dots button[aria-current="step"] { background: #5ee6ff; color: #0e0f1c; border-color: #5ee6ff; }
  .acts button[aria-selected="true"] span { color: #0e0f1c; opacity: 0.7; }
  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(#8b7cf8, #5ee6ff); border-radius: 5px; }
`

// les storyboards sont servis par le même site, on peut donc les repeindre aux couleurs du portfolio
function themeStoryboard(iframe) {
  const doc = iframe.contentDocument
  if (!doc) return
  const root = doc.documentElement
  root.dataset.theme = 'dark'
  for (const [name, value] of Object.entries(spaceTheme)) {
    root.style.setProperty(name, value)
  }
  const style = doc.createElement('style')
  style.textContent = spaceOverrides
  doc.head.append(style)
}

function Warp() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const cx = canvas.width / 2
    const cy = canvas.height / 2
    const maxDist = Math.hypot(cx, cy)
    const stars = Array.from({ length: 300 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: Math.random() * maxDist,
      speed: Math.random() * 0.8 + 0.2,
    }))
    const start = performance.now()
    let frame

    function speedAt(t) {
      if (reduceMotion) return 0.3
      if (t < 0.9) return 1 + 40 * t * t
      if (t < 1.6) return 33 - (t - 0.9) * 46
      return 0.6
    }

    function draw(now) {
      const boost = speedAt((now - start) / 1000)
      ctx.globalAlpha = 1
      ctx.fillStyle = 'rgba(3, 3, 8, 0.3)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = '#dfe7ff'

      for (const star of stars) {
        const from = star.dist
        star.dist += star.speed * boost
        if (star.dist > maxDist) {
          star.dist = Math.random() * 60
          continue
        }
        const cos = Math.cos(star.angle)
        const sin = Math.sin(star.angle)
        ctx.globalAlpha = Math.min(1, star.dist / (maxDist * 0.4))
        ctx.lineWidth = 1 + star.speed
        ctx.beginPath()
        ctx.moveTo(cx + cos * from, cy + sin * from)
        ctx.lineTo(cx + cos * star.dist, cy + sin * star.dist)
        ctx.stroke()
      }
      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}

function MissionPlan({ plan, onClose }) {
  const { t } = useLanguage()
  const [closing, setClosing] = useState(false)
  const [ready, setReady] = useState(false)
  const iframeRef = useRef(null)

  function close() {
    setClosing(true)
    setTimeout(onClose, 350)
  }

  function onKey(e) {
    if (e.key === 'Escape') close()
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function handleLoad() {
    const frame = iframeRef.current
    themeStoryboard(frame)
    frame.contentWindow.addEventListener('keydown', onKey)
    frame.focus()
    setReady(true)
  }

  return createPortal(
    <div className={closing ? 'plan closing' : 'plan'} role="dialog" aria-modal="true" aria-label={plan.title}>
      <Warp />
      <div className="plan-screen">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <header className="plan-hud">
          <div className="plan-hud-title">
            <p className="plan-hud-label">
              <span className="pulse" />
              {t.plan.incoming} · {t.projects.mission} {plan.num}
            </p>
            <h3>{plan.title}</h3>
          </div>
          <span className="plan-hint">{t.plan.hint}</span>
          <button type="button" className="btn" onClick={close}>✕ {t.plan.close}</button>
        </header>
        <iframe
          ref={iframeRef}
          src={plan.src}
          title={plan.title}
          className={ready ? 'ready' : ''}
          onLoad={handleLoad}
        />
      </div>
    </div>,
    document.body
  )
}

export function PlanPreview({ src, label, onOpen }) {
  const [ready, setReady] = useState(false)

  return (
    <div className="mission-visual plan-preview">
      <iframe
        src={src}
        title=""
        tabIndex={-1}
        aria-hidden="true"
        className={ready ? 'ready' : ''}
        onLoad={(e) => {
          themeStoryboard(e.target)
          setReady(true)
        }}
      />
      <button type="button" className="plan-preview-cta" onClick={onOpen}>
        <span>▶ {label}</span>
      </button>
    </div>
  )
}

export default MissionPlan
