import { useState } from 'react'
import Icons from '../utils/Icons'
import '../styles/Config.css'

function Config({ baseUrl, apiToken, onBaseUrlChange, onTokenUpdate, onRequest }) {
  const [tempBaseUrl, setTempBaseUrl] = useState(baseUrl)
  const [loginData, setLoginData] = useState({
    email: 'admin@example.com',
    password: 'password',
    deviceName: 'React Client'
  })
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [loggingIn, setLoggingIn] = useState(false)

  const handleBaseUrlChange = (value) => {
    setTempBaseUrl(value)
    onBaseUrlChange(value)
  }

  const handleLogin = async () => {
    setLoggingIn(true)
    try {
      const response = await fetch(`${tempBaseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(loginData)
      })

      const data = await response.json()

      if (data.token) {
        onTokenUpdate(data.token)
        setShowLoginForm(false)
        alert('Autenticado exitosamente')
      } else {
        alert('Error en la autenticación: ' + (data.message || 'Token no recibido'))
      }
    } catch (error) {
      alert('Error de conexión: ' + error.message)
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch(`${tempBaseUrl}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiToken}`,
          'Accept': 'application/json'
        }
      })
      onTokenUpdate('')
      alert('Sesión cerrada')
    } catch (error) {
      alert('Error: ' + error.message)
    }
  }

  return (
    <div className="config">
      <div className="config-section">
        <h2>
          <span style={{ marginRight: '0.5rem' }}>{Icons.settings}</span>
          Configuración
        </h2>

        <div className="config-item">
          <label>Base URL:</label>
          <input
            type="text"
            value={tempBaseUrl}
            onChange={(e) => handleBaseUrlChange(e.target.value)}
            placeholder="http://localhost:8000/api/v1"
            className="config-input"
          />
          <small>URL base de la API (editable)</small>
        </div>

        <div className="config-item">
          <label>API Token:</label>
          <div className="token-display">
            {apiToken ? (
              <>
                <input
                  type="password"
                  value={apiToken}
                  disabled
                  className="config-input token-input"
                />
                <button onClick={handleLogout} className="btn btn-logout">
                  {Icons.logout} Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLoginForm(!showLoginForm)}
                className="btn btn-login"
              >
                {Icons.login} Login
              </button>
            )}
          </div>
          <small>Token de autenticación (no editable) {apiToken ? `${Icons.check} Activo` : `${Icons.x} Inactivo`}</small>
        </div>

        {showLoginForm && !apiToken && (
          <div className="login-form">
            <h3>Iniciar Sesión</h3>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              className="form-input"
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Device Name"
              value={loginData.deviceName}
              onChange={(e) => setLoginData({ ...loginData, deviceName: e.target.value })}
              className="form-input"
            />
            <button
              onClick={handleLogin}
              disabled={loggingIn}
              className="btn btn-primary"
            >
              {loggingIn ? 'Autenticando...' : 'Autenticar'}
            </button>
          </div>
        )}
      </div>

      <div className="config-section">
        <h2>
          <span style={{ marginRight: '0.5rem' }}>{Icons.book}</span>
          Información de la API
        </h2>
        <div className="api-info">
          <h4>Endpoints Disponibles:</h4>
          <ul>
            <li><strong>Auth:</strong> Login, Logout</li>
            <li><strong>Characters:</strong> CRUD completo</li>
            <li><strong>Users:</strong> CRUD completo</li>
          </ul>
          <p>Todos los endpoints requieren autenticación (excepto login)</p>
        </div>
      </div>
    </div>
  )
}

export default Config
