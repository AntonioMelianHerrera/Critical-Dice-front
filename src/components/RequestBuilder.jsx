import { useState } from 'react'
import Icons from '../utils/Icons'
import '../styles/RequestBuilder.css'

const PRESETS = {
  characters: [
    {
      name: 'List All Characters',
      method: 'GET',
      endpoint: '/characters',
      body: null
    },
    {
      name: 'Create Character',
      method: 'POST',
      endpoint: '/characters',
      body: {
        system: 'dnd',
        playerName: 'Test Player',
        characterName: 'Test Character',
        race: 'Human',
        class: 'Fighter',
        background: 'Soldier',
        strength: 15,
        dexterity: 12,
        constitution: 14,
        intelligence: 10,
        wisdom: 13,
        charisma: 11,
        appliedModifiers: 'None'
      }
    },
    {
      name: 'Get Single Character',
      method: 'GET',
      endpoint: '/characters/1',
      body: null
    },
    {
      name: 'Update Character',
      method: 'PATCH',
      endpoint: '/characters/1',
      body: {
        characterName: 'Updated Character',
        strength: 18
      }
    },
    {
      name: 'Delete Character',
      method: 'DELETE',
      endpoint: '/characters/1',
      body: null
    }
  ],
  users: [
    {
      name: 'List All Users',
      method: 'GET',
      endpoint: '/users',
      body: null
    },
    {
      name: 'Create User',
      method: 'POST',
      endpoint: '/users',
      body: {
        name: 'New User',
        email: 'new.user@example.com',
        password: 'password123',
        is_admin: false
      }
    },
    {
      name: 'Get Single User',
      method: 'GET',
      endpoint: '/users/1',
      body: null
    },
    {
      name: 'Update User',
      method: 'PATCH',
      endpoint: '/users/1',
      body: {
        name: 'Updated User'
      }
    },
    {
      name: 'Delete User',
      method: 'DELETE',
      endpoint: '/users/1',
      body: null
    }
  ]
}

function RequestBuilder({ baseUrl, apiToken, onRequest, loading, onTokenUpdate }) {
  const [selectedCategory, setSelectedCategory] = useState('characters')
  const [method, setMethod] = useState('GET')
  const [endpoint, setEndpoint] = useState('/characters')
  const [body, setBody] = useState('')
  const [customHeaders, setCustomHeaders] = useState('')
  const [selectedId, setSelectedId] = useState('1')
  const [selectedPresetName, setSelectedPresetName] = useState('')

  const methods = ['GET', 'POST', 'PATCH', 'DELETE']
  const categories = ['characters', 'users']

  const presetNeedsId = (presetName) => {
    return presetName.includes('Single') || presetName.includes('Update') || presetName.includes('Delete')
  }

  const getBaseEndpoint = (fullEndpoint) => {
    return fullEndpoint.replace(/\/\d+$/, '')
  }

  const handlePresetSelect = (preset) => {
    setMethod(preset.method)
    setSelectedPresetName(preset.name)
    
    if (presetNeedsId(preset.name)) {
      const idMatch = preset.endpoint.match(/\/(\d+)$/)
      const id = idMatch ? idMatch[1] : '1'
      setSelectedId(id)
      setEndpoint(preset.endpoint)
    } else {
      setSelectedId('1')
      setEndpoint(preset.endpoint)
    }
    setBody(preset.body ? JSON.stringify(preset.body, null, 2) : '')
  }

  const handleIdChange = (newId) => {
    const baseEndpoint = getBaseEndpoint(endpoint)
    const updatedEndpoint = `${baseEndpoint}/${newId}`
    setSelectedId(newId)
    setEndpoint(updatedEndpoint)
  }

  const handleSendRequest = () => {
    try {
      let parsedBody = null
      if (body && (method === 'POST' || method === 'PATCH')) {
        parsedBody = JSON.parse(body)
      }

      let parsedHeaders = {}
      if (customHeaders) {
        const lines = customHeaders.split('\n').filter(line => line.trim())
        lines.forEach(line => {
          const [key, value] = line.split(':').map(s => s.trim())
          if (key && value) {
            parsedHeaders[key] = value
          }
        })
      }

      onRequest(method, endpoint, parsedBody, parsedHeaders)
    } catch (error) {
      alert('❌ Error en JSON: ' + error.message)
    }
  }

  const currentPresets = PRESETS[selectedCategory] || []

  return (
    <div className="request-builder">
      <h2>
        <span style={{ marginRight: '0.5rem' }}>{Icons.building}</span>
        Constructor de Solicitud
      </h2>

      <div className="builder-section">
        <div className="method-endpoint">
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="method-select">
            {methods.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="/endpoint"
            className="endpoint-input"
          />
          <button
            onClick={handleSendRequest}
            disabled={loading || !apiToken}
            className={`btn btn-send ${loading ? 'loading' : ''}`}
            title="Enviar solicitud"
          >
            {loading ? (
              <>
                <span>{Icons.send}</span> Enviando...
              </>
            ) : (
              <>
                <span>{Icons.send}</span> Enviar
              </>
            )}
          </button>
        </div>

        {!apiToken && (
          <div className="warning">
            <span>{Icons.alert}</span> Requiere autenticación. Inicia sesión en la configuración.
          </div>
        )}
      </div>

      <div className="builder-section">
        <h3>Presets Rápidos</h3>
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`tab ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="presets-list">
          {currentPresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetSelect(preset)}
              className={`preset-btn ${method === preset.method && endpoint === preset.endpoint ? 'selected' : ''}`}
            >
              <span className={`method-badge ${preset.method.toLowerCase()}`}>
                {preset.method}
              </span>
              {preset.name}
            </button>
          ))}
        </div>

        {presetNeedsId(selectedPresetName) && (
          <div className="id-selector">
            <label htmlFor="resource-id">ID del recurso:</label>
            <input
              id="resource-id"
              type="number"
              min="1"
              value={selectedId}
              onChange={(e) => handleIdChange(e.target.value)}
              className="id-input"
              placeholder="Ej: 1"
            />
            <small>Cambia el ID para consultar un recurso específico</small>
          </div>
        )}
      </div>

      {(method === 'POST' || method === 'PATCH') && (
        <div className="builder-section">
          <h3>Body (JSON)</h3>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder='{"key": "value"}'
            className="code-editor"
          />
        </div>
      )}

      <div className="builder-section">
        <h3>Headers Personalizados</h3>
        <textarea
          value={customHeaders}
          onChange={(e) => setCustomHeaders(e.target.value)}
          placeholder="Header-Name: value&#10;Another-Header: value"
          className="code-editor small"
        />
        <small>Formato: Header-Name: value (una por línea)</small>
      </div>

      <div className="url-preview">
        <strong>URL Completa:</strong>
        <code>{baseUrl}{endpoint}</code>
      </div>
    </div>
  )
}

export default RequestBuilder
