# 📁 Estructura del Proyecto

```
Critical-Dice front/
│
├── 📄 package.json                 # Dependencias y scripts
├── 📄 vite.config.js               # Configuración de build (Vite)
├── 📄 index.html                   # Página principal HTML
├── 📄 .gitignore                   # Archivos a ignorar en git
├── 📄 .env.example                 # Variables de entorno (ejemplo)
│
├── 📚 README.md                    # Documentación completa
├── ⚡ QUICKSTART.md               # Guía rápida (este archivo)
├── 📋 PROJECT_STRUCTURE.md         # Esta estructura
│
├── 📁 src/                         # Código fuente
│   │
│   ├── 📄 main.jsx                 # Punto de entrada (ReactDOM)
│   ├── 📄 App.jsx                  # Componente raíz
│   │
│   ├── 📁 components/              # Componentes de React
│   │   ├── 📄 Config.jsx           # Panel de configuración y login
│   │   ├── 📄 RequestBuilder.jsx   # Constructor de requests HTTP
│   │   └── 📄 ResponseViewer.jsx   # Visor de respuestas JSON
│   │
│   └── 📁 styles/                  # Hojas de estilos CSS
│       ├── 📄 index.css            # Estilos globales (reset, tipografía)
│       ├── 📄 App.css              # Layout principal (flexbox, grid)
│       ├── 📄 Config.css           # Estilos del panel de configuración
│       ├── 📄 RequestBuilder.css   # Estilos del constructor de requests
│       └── 📄 ResponseViewer.css   # Estilos del visor de respuestas
│
└── 📁 node_modules/               # Dependencias (se crea con npm install)
    └── (generado automáticamente)
```

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────────────────────────┐
│                      App.jsx (Estado Global)                │
│  - baseUrl                                                  │
│  - apiToken                                                 │
│  - response                                                 │
│  - loading                                                  │
└─────────────────────────────────────────────────────────────┘
         │                            │
         ▼                            ▼
    ┌──────────────┐         ┌──────────────────────┐
    │  Config      │         │ RequestBuilder       │
    │ - Login      │         │ - Métodos HTTP       │
    │ - Token      │         │ - Endpoints          │
    │ - Base URL   │         │ - Presets            │
    └──────────────┘         │ - Headers/Body       │
         │                   └──────────────────────┘
         └────────────┬─────────────────┤
                      │ onRequest()
                      │ (Fetch API)
                      ▼
              ┌──────────────────┐
              │   Backend API    │
              │  (Critical Dice) │
              └──────────────────┘
                      │
                      │ Response JSON
                      ▼
         ┌──────────────────────────┐
         │  ResponseViewer          │
         │ - Status Code            │
         │ - Headers                │
         │ - JSON Body              │
         │ - Acciones (Copy, DL)    │
         └──────────────────────────┘
```

## 📤 Componentes Principales

### Config.jsx
**Responsabilidades:**
- Panel de configuración en sidebar
- Input para cambiar base URL
- Gestión de login/logout
- Muestra token (no editable)
- Info de API disponible

**Estado local:**
- `tempBaseUrl` - URL temporal
- `loginData` - Credenciales
- `showLoginForm` - Visibilidad del formulario
- `loggingIn` - Estado de carga

### RequestBuilder.jsx
**Responsabilidades:**
- Constructor visual de solicitudes HTTP
- Selector de método (GET, POST, PATCH, DELETE)
- Input de endpoint
- Editor de JSON para body
- Headers personalizados
- Presets rápidos (Characters y Users)

**Props:**
- `baseUrl` - URL base
- `apiToken` - Token de autenticación
- `onRequest` - Callback para enviar request
- `loading` - Estado de carga

### ResponseViewer.jsx
**Responsabilidades:**
- Mostrar respuestas HTTP
- Visualizar status code con colores
- Visor de JSON con sintaxis clara
- Headers de respuesta
- Acciones (copiar, descargar)
- Spinner de carga

**Props:**
- `response` - Objeto de respuesta
- `error` - Mensaje de error
- `loading` - Estado de carga

## 🎨 Esquema de Colores

```
Primary:    #667eea (Azul violeta)
Secondary:  #764ba2 (Más oscuro)
Success:    #2ecc71 (Verde)
Warning:    #f39c12 (Naranja)
Danger:     #e74c3c (Rojo)
Info:       #4a90e2 (Azul)
Background: #f5f5f5 (Gris claro)
White:      #ffffff
Dark:       #333333
```

## 📱 Responsive Breakpoints

- **Desktop**: Grid 2 columnas (Request + Response)
- **Tablet (1200px)**: Grid 1 columna (stackeado)
- **Mobile (768px)**: Sidebar en top, Main content full width

## 🔐 Autenticación

**Flujo:**
1. Usuario hace login con email/password
2. Backend devuelve `token`
3. Token se almacena en estado de App
4. Token se incluye en header `Authorization: Bearer {token}`
5. Token se muestra (no editable)
6. Al logout, se limpia el token

## 📡 API Requests

**Headers por defecto:**
- `Content-Type: application/json`
- `Authorization: Bearer {token}` (si existe)
- Custom headers (si se agregan)

**Métodos soportados:**
- GET: Sin body
- POST: Con body JSON
- PATCH: Con body JSON
- DELETE: Sin body

## ⚙️ Configuración

**Vite:**
- Framework: React con JSX
- Port: 5173
- Refresh rápido (HMR)

**Dependencias:**
- react@18.2.0
- react-dom@18.2.0
- vite (bundler)
- @vitejs/plugin-react (soporte JSX)

## 🚀 Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` con:
- `index.html` - Página principal
- `assets/` - JavaScript/CSS optimizados
- Listo para desplegar en cualquier servidor estático

---

**Creado**: Marzo 2026
**Framework**: React 18 + Vite
**Tipo de Proyecto**: Cliente API (tipo Postman)
