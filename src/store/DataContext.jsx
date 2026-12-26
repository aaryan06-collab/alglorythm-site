import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ADMIN_PASSCODE, STORAGE_KEY, seedEvents, seedTeam } from '../data/seed.js'

const DataContext = createContext(null)

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.events) && Array.isArray(parsed.team)) {
        return { events: parsed.events, team: parsed.team }
      }
    }
  } catch {
    /* fall back to seed */
  }
  return { events: seedEvents, team: seedTeam }
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export function DataProvider({ children }) {
  const [data, setData] = useState(loadData)
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('alglorythm_admin') === '1')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const login = (passcode) => {
    if (passcode === ADMIN_PASSCODE) {
      setIsAdmin(true)
      sessionStorage.setItem('alglorythm_admin', '1')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
    sessionStorage.removeItem('alglorythm_admin')
  }

  const saveEvent = (event) => {
    setData((prev) => {
      const exists = prev.events.some((e) => e.id === event.id)
      const events = exists
        ? prev.events.map((e) => (e.id === event.id ? { ...e, ...event } : e))
        : [{ ...event, id: uid('e') }, ...prev.events]
      return { ...prev, events }
    })
  }

  const deleteEvent = (id) => {
    setData((prev) => ({ ...prev, events: prev.events.filter((e) => e.id !== id) }))
  }

  const saveMember = (member) => {
    setData((prev) => {
      const exists = prev.team.some((m) => m.id === member.id)
      const team = exists
        ? prev.team.map((m) => (m.id === member.id ? { ...m, ...member } : m))
        : [...prev.team, { ...member, id: uid('t') }]
      return { ...prev, team }
    })
  }

  const deleteMember = (id) => {
    setData((prev) => ({ ...prev, team: prev.team.filter((m) => m.id !== id) }))
  }

  const value = useMemo(
    () => ({ ...data, isAdmin, login, logout, saveEvent, deleteEvent, saveMember, deleteMember }),
    [data, isAdmin]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
