import { useEffect, useRef } from 'react'

export default function AboutSlide({ open, onClose }) {
  const backRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    // Fokus ke tombol kembali setelah slide masuk.
    const t = setTimeout(() => backRef.current?.focus(), 450)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [open, onClose])

  return (
    <section
      className={`about ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      aria-label="???"
    >
      <div className="about__center">
        <span className="about__666">666</span>
      </div>

      <button
        ref={backRef}
        type="button"
        className="btn about__back"
        onClick={onClose}
      >
        ← KEMBALI
      </button>
    </section>
  )
}
