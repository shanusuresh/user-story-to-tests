import React, { useState } from 'react'

type Props = {
  onFetched: (data: any) => void
}

export default function JiraFetchButton({ onFetched }: Props) {
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setError(null)
    if (!key) {
      setError('Enter issue key (e.g. PROJ-123)')
      return
    }
    setLoading(true)
    try {
      const base = (import.meta.env.VITE_API_BASE_URL) || 'http://localhost:9090/api'
      const res = await fetch(`${base}/jira/issue/${encodeURIComponent(key)}`)
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(text || res.statusText)
      }
      const data = await res.json()
      onFetched(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch from Jira')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
      <input
        value={key}
        onChange={e => setKey(e.target.value)}
        placeholder="JIRA-123"
        aria-label="jira-key"
        style={{ padding: 8, borderRadius: 6, border: '1px solid #e1e8ed' }}
      />
      <button onClick={handleClick} disabled={loading} style={{ padding: '8px 12px', borderRadius: 6 }}>
        {loading ? 'Fetching…' : 'Fetch Story'}
      </button>
      {error && <span style={{ color: 'red' }}>{error}</span>}
    </div>
  )
}
