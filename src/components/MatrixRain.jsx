import { useEffect, useRef } from 'react'

const CHARS =
  'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789'.split('')

const FONT_SIZE = 16
const randomChar = () => CHARS[(Math.random() * CHARS.length) | 0]

export default function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    // Warna dibaca dari tokens.css supaya satu sumber kebenaran.
    const css = getComputedStyle(document.documentElement)
    const token = (name, fallback) =>
      css.getPropertyValue(name).trim() || fallback
    const BG = token('--bg', '#0a0405')
    const BLOOD = token('--blood', '#a01018')
    const FLAME = token('--flame', '#ff2b2b')

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const frameInterval = reduceMotion ? 90 : 45 // ms per langkah

    let width = 0
    let height = 0
    let columns = 0
    let drops = [] // baris kepala hujan per kolom
    let speeds = [] // peluang maju per frame (variasi kecepatan)
    let lastChars = [] // karakter kepala terakhir, untuk diwarnai ulang
    let rafId = 0
    let lastTime = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `${FONT_SIZE}px "JetBrains Mono", "Courier New", monospace`
      ctx.textBaseline = 'top'
      ctx.fillStyle = BG
      ctx.fillRect(0, 0, width, height)

      const nextColumns = Math.ceil(width / FONT_SIZE)
      // Pertahankan kolom yang sudah ada saat resize (mis. address bar HP).
      for (let i = columns; i < nextColumns; i++) {
        drops[i] = Math.floor((Math.random() * -height) / FONT_SIZE)
        speeds[i] = 0.45 + Math.random() * 0.55
        lastChars[i] = randomChar()
      }
      drops.length = speeds.length = lastChars.length = nextColumns
      columns = nextColumns
    }

    const draw = (time) => {
      rafId = requestAnimationFrame(draw)
      if (time - lastTime < frameInterval) return
      lastTime = time

      // Fade tipis → jejak hujan memudar pelan.
      ctx.fillStyle = 'rgba(10, 4, 5, 0.09)'
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < columns; i++) {
        if (Math.random() > speeds[i]) continue

        const x = i * FONT_SIZE
        const row = drops[i]
        const y = row * FONT_SIZE

        // Kepala sebelumnya berubah dari merah menyala → merah darah.
        if (row > 0) {
          const py = y - FONT_SIZE
          ctx.fillStyle = BG
          ctx.fillRect(x, py, FONT_SIZE, FONT_SIZE)
          ctx.fillStyle = BLOOD
          ctx.fillText(lastChars[i], x, py)
        }

        // Kepala baru.
        if (row >= 0) {
          const ch = randomChar()
          lastChars[i] = ch
          ctx.fillStyle = FLAME
          ctx.fillText(ch, x, y)
        }

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0
          speeds[i] = 0.45 + Math.random() * 0.55
        } else {
          drops[i] = row + 1
        }
      }
    }

    resize()
    window.addEventListener('resize', resize)
    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />
}
