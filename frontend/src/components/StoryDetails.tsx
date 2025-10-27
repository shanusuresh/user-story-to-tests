import React from 'react'

export default function StoryDetails({ issue }: { issue: any | null }) {
  if (!issue) return null
  const fields = issue.fields || {}
  return (
    <section style={{ background: 'white', padding: 12, borderRadius: 8, marginTop: 12 }}>
      <h3 style={{ marginBottom: 8 }}>{issue.key}: {fields.summary}</h3>
      <div style={{ color: '#666', marginBottom: 8 }}>
        <strong>Type:</strong> {fields.issuetype?.name} &nbsp;&nbsp;
        <strong>Status:</strong> {fields.status?.name}
      </div>
      <div>
        <h4 style={{ marginBottom: 6 }}>Description</h4>
        <div style={{ color: '#333' }} dangerouslySetInnerHTML={{ __html: fields.description || '' }} />
      </div>
    </section>
  )
}
