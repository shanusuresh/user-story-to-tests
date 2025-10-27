import express from 'express'
import fetch from 'node-fetch'

const router = express.Router()

router.get('/issue/:issueKey', async (req, res, next) => {
  try {
    const { issueKey } = req.params
    const JIRA_BASE = process.env.JIRA_BASE_URL
    const JIRA_EMAIL = process.env.JIRA_EMAIL
    const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN

    if (!JIRA_BASE || !JIRA_EMAIL || !JIRA_API_TOKEN) {
      return res.status(500).json({ error: 'JIRA credentials not configured on server' })
    }

    const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')
    const jiraUrl = `${JIRA_BASE.replace(/\/$/, '')}/rest/api/2/issue/${encodeURIComponent(issueKey)}`

    const resp = await fetch(jiraUrl, {
      method: 'GET',
      headers: {
        Authorization: `Basic ${auth}`,
        Accept: 'application/json'
      }
    })

    if (!resp.ok) {
      const text = await resp.text().catch(() => '')
      return res.status(resp.status).json({ error: text || resp.statusText })
    }

    const data = await resp.json()
    res.json(data)
  } catch (err) {
    next(err)
  }
})

export { router as jiraRouter }
