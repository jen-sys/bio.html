import { useEffect } from 'react'

// Fallback kalau /public/profile.jpg belum ada: sigil pentagram merah.
const FALLBACK_AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#14080a"/>
      <circle cx="50" cy="52" r="40" fill="none" stroke="#a01018" stroke-width="2"/>
      <path d="M50 16 L71.16 81.12 L15.76 40.88 L84.24 40.88 L28.84 81.12 Z"
            fill="none" stroke="#ff2b2b" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`
  )

function Avatar({ src, alt, className }) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={(e) => {
        const img = e.currentTarget
        if (img.dataset.fallback) return // cegah loop error
        img.dataset.fallback = '1'
        img.src = FALLBACK_AVATAR
      }}
    />
  )
}

export default function ProfileMenu({
  profile,
  open,
  onToggle,
  onClose,
  onOpenAbout,
}) {
  // Tutup dengan tombol Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <button
        type="button"
        className="profile-trigger"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="profile-panel"
      >
        <Avatar
          className="profile-trigger__img"
          src={profile.photo}
          alt=""
        />
        <span className="profile-trigger__text">PROFIL</span>
      </button>

      <div
        className={`backdrop ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="profile-panel"
        className={`profile-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Profil"
        aria-hidden={!open}
      >
        <header className="profile-panel__head">
          <span className="profile-panel__label">// PROFILE.SYS</span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Tutup panel profil"
          >
            ✕
          </button>
        </header>

        <Avatar
          className="profile-panel__photo"
          src={profile.photo}
          alt={`Foto ${profile.name}`}
        />

        <h2 className="profile-panel__name">{profile.name}</h2>
        <p className="profile-panel__role">{profile.role}</p>

        <dl className="profile-panel__info">
          <div>
            <dt>LOKASI</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>STATUS</dt>
            <dd>{profile.status}</dd>
          </div>
          <div>
            <dt>MODE</dt>
            <dd className="is-hot">{profile.mode}</dd>
          </div>
        </dl>

        <button type="button" className="btn" onClick={onOpenAbout}>
          SPADE
        </button>
      </aside>
    </>
  )
}
