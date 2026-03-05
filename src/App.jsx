import { useState } from 'react'
import Config from './components/Config'
import RequestBuilder from './components/RequestBuilder'
import ResponseViewer from './components/ResponseViewer'
import './styles/App.css'

function App() {
  const [baseUrl, setBaseUrl] = useState('http://localhost:8000/api/v1')
  const [apiToken, setApiToken] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleRequest = async (method, endpoint, body = null, headers = {}) => {
    setLoading(true)
    setError(null)

    try {
      const url = `${baseUrl}${endpoint}`
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      }

      if (apiToken) {
        options.headers.Authorization = `Bearer ${apiToken}`
      }

      if (body && (method === 'POST' || method === 'PATCH')) {
        options.body = JSON.stringify(body)
      }

      const res = await fetch(url, options)
      const data = await res.json().catch(() => ({ error: 'No JSON response' }))

      setResponse({
        status: res.status,
        statusText: res.statusText,
        headers: Object.fromEntries(res.headers),
        data,
        url,
        method,
        timestamp: new Date().toLocaleTimeString()
      })
    } catch (err) {
      setError(err.message)
      setResponse({
        status: 0,
        statusText: 'Error',
        data: { error: err.message },
        url: `${baseUrl}${endpoint}`,
        method,
        timestamp: new Date().toLocaleTimeString()
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Critical Dice API Client</h1>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <Config
            baseUrl={baseUrl}
            apiToken={apiToken}
            onBaseUrlChange={setBaseUrl}
            onTokenUpdate={setApiToken}
            onRequest={handleRequest}
          />
        </aside>

        <main className="main-content">
          <div className="content-grid">
            <RequestBuilder
              baseUrl={baseUrl}
              apiToken={apiToken}
              onRequest={handleRequest}
              loading={loading}
              onTokenUpdate={setApiToken}
            />
            <ResponseViewer
              response={response}
              error={error}
              loading={loading}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
