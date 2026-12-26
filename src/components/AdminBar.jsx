import { useData } from '../store/DataContext.jsx'

export default function AdminBar() {
  const { isAdmin, logout } = useData()
  if (!isAdmin) return null
  return (
    <div className="admin-bar" role="status" aria-live="polite">
      <span className="admin-bar-left">
        <span className="admin-dot" aria-hidden="true" />
        <span className="admin-bar-label">ADMIN MODE ON</span>
        <span className="admin-bar-note">Edits save to this browser and show up immediately.</span>
      </span>
      <button className="btn btn-small btn-ghost-light" onClick={logout}>LOG OUT</button>
    </div>
  )
}
