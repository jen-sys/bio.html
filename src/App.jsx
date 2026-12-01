import { useState } from 'react'
import MatrixRain from './components/MatrixRain.jsx'
import ProfileMenu from './components/ProfileMenu.jsx'
import AboutSlide from './components/AboutSlide.jsx'

// Ganti data ini dengan datamu sendiri.
const PROFILE = {
  name: 'Luci4',
  role: 'Pentester',
  photo: '/profile.jpg',
  location: '???',
  status: 'ONLINE',
  mode: '666',
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  const openAbout = () => {
    setMenuOpen(false)
    setAboutOpen(true)
  }

  return (
    <>
      <MatrixRain />
      <div className="vignette" aria-hidden="true" />

      <main className="hero">
        <p className="hero__prompt">
          <span className="hero__user">root@void</span>
          <span className="hero__sep">:</span>
          <span className="hero__path">~</span>
          <span className="hero__sep">$</span> whoami
          <span className="hero__cursor" aria-hidden="true" />
        </p>
        <h1 className="hero__title">{PROFILE.name}</h1>
        <p className="hero__role">{PROFILE.role}</p>
      </main>

      <ProfileMenu
        profile={PROFILE}
        open={menuOpen}
        onToggle={() => setMenuOpen((v) => !v)}
        onClose={() => setMenuOpen(false)}
        onOpenAbout={openAbout}
      />

      <AboutSlide open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  )
}
