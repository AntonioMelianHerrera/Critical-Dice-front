import Icons from '../utils/Icons'
import '../styles/ResponseViewer.css'

function ResponseViewer({ response, error, loading }) {
  if (loading) {
    return (
      <div className="response-viewer">
        <h2>
          <span style={{ marginRight: '0.5rem' }}>{Icons.download}</span>
          Respuesta
        </h2>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Cargando...</p>
        </div>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="response-viewer">
        <h2>
          <span style={{ marginRight: '0.5rem' }}>{Icons.download}</span>
          Respuesta
        </h2>
        <div className="no-response">
          <p>Envía una solicitud para ver la respuesta aquí</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'success'
    if (status >= 300 && status < 400) return 'redirect'
    if (status >= 400 && status < 500) return 'client-error'
    if (status >= 500) return 'server-error'
    return 'error'
  }

  const getMethodColor = (method) => {
    return method.toLowerCase()
  }

  return (
    <div className="response-viewer">
      <h2>
        <span style={{ marginRight: '0.5rem' }}>{Icons.download}</span>
        Respuesta
      </h2>

      <div className="response-meta">
        <div className="meta-item">
          <span className={`method-badge ${getMethodColor(response.method)}`}>
            {response.method}
          </span>
          <code className="meta-code">{response.url}</code>
        </div>

        <div className="meta-item">
          <strong>Timestamp:</strong>
          <span>{response.timestamp}</span>
        </div>

        <div className="meta-item">
          <strong>Status:</strong>
          <span className={`status-code ${getStatusColor(response.status)}`}>
            {response.status} {response.statusText}
          </span>
        </div>
      </div>

      <div className="response-tabs">
        <div className="tab-content active">
          <h3>Body</h3>
          <pre className="response-body">
            {JSON.stringify(response.data, null, 2)}
          </pre>
        </div>

        <div className="tab-content">
          <h3>Headers</h3>
          <div className="headers-list">
            {Object.entries(response.headers).map(([key, value]) => (
              <div key={key} className="header-item">
                <strong>{key}:</strong>
                <span>{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <strong>{Icons.alert} Error:</strong> {error}
        </div>
      )}

      <div className="response-actions">
        <button
          onClick={() => {
            navigator.clipboard.writeText(JSON.stringify(response.data, null, 2))
            alert('Copiado al portapapeles')
          }}
          className="btn btn-small"
        >
          {Icons.copy} Copiar Body
        </button>
        <button
          onClick={() => {
            const dataStr = JSON.stringify(response.data, null, 2)
            const element = document.createElement('a')
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(dataStr))
            element.setAttribute('download', `response-${Date.now()}.json`)
            element.style.display = 'none'
            document.body.appendChild(element)
            element.click()
            document.body.removeChild(element)
          }}
          className="btn btn-small"
        >
          {Icons.download} Descargar JSON
        </button>
      </div>
    </div>
  )
}

export default ResponseViewer
