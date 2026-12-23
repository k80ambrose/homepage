import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const TO = 'katiegambrose@gmail.com'

export default function ResumeRequest({ onClose }) {
  const [name, setName] = useState('')
  const [who, setWho] = useState('')
  const [why, setWhy] = useState('')
  const [sent, setSent] = useState(false)
  const firstField = useRef(null)

  useEffect(() => {
    firstField.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `Résumé request from ${name}`
    const body = `Who I am: ${who}\n\nWhy I want your résumé: ${why}\n\n— ${name}`
    window.location.href =
      `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-request-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">×</button>

        {sent ? (
          <>
            <h2 id="resume-request-title">Thanks!</h2>
            <p className="modal-note">
              Your email app should have opened with the request. Hit send and I'll get back to you.
              If nothing opened, email me at <a href={`mailto:${TO}`}>{TO}</a>.
            </p>
          </>
        ) : (
          <form onSubmit={onSubmit}>
            <h2 id="resume-request-title">Want my résumé?</h2>
            <p className="modal-note">Sure, but first…</p>

            <label>
              What's your name?
              <input ref={firstField} required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Who are you?
              <input
                required
                placeholder="Recruiter at…, fellow dev, my mom…"
                value={who}
                onChange={(e) => setWho(e.target.value)}
              />
            </label>
            <label>
              And why do you want my résumé?
              <textarea required rows={3} value={why} onChange={(e) => setWhy(e.target.value)} />
            </label>

            <button type="submit" className="modal-submit">Send request →</button>
          </form>
        )}
      </div>
    </div>,
    document.body
  )
}
