import { useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import useModalFocus from './useModalFocus.js'

function LoginModal({ onClose, onSuccess }) {
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  useModalFocus(onClose)

  const submit = (e) => {
    e.preventDefault()
    const ok = onSuccess(pass)
    if (ok) {
      onClose()
    } else {
      setError('Wrong passcode. Try again.')
    }
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Admin login" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal brutal-card">
        <div className="modal-head">
          <p className="eyebrow">RESTRICTED AREA</p>
          <h2 className="modal-title">ADMIN LOGIN</h2>
        </div>
        <p className="modal-copy">Enter the passcode to manage events and team members. (Prototype gate — see README.)</p>
        <form onSubmit={submit} className="modal-form">
          <label className="field">
            <span className="field-label">PASSCODE</span>
            <input
              className="field-input"
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete="current-password"
              placeholder="Enter passcode"
            />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>CANCEL</button>
            <button type="submit" className="btn btn-pop">UNLOCK</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function AdminGate() {
  const { isAdmin, login } = useData()
  const [open, setOpen] = useState(false)

  if (isAdmin) {
    return <span className="admin-footer-note" aria-label="Admin mode is active">ADMIN MODE ACTIVE</span>
  }

  return (
    <>
      <button className="admin-entry" onClick={() => setOpen(true)} aria-haspopup="dialog">
        Admin
      </button>
      {open && <LoginModal onClose={() => setOpen(false)} onSuccess={login} />}
    </>
  )
}
