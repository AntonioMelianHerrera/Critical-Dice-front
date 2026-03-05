# 🎲 Critical Dice API Cliente

Cliente web interactivo para probar la **Critical Dice API**, similar a Postman pero integrado en el navegador.

## ✨ Características

- 🔐 **Autenticación**: Sistema de login/logout integrado
- 📤 **Constructor de Solicitudes**: Interfaz intuitiva para crear requests HTTP
- 📥 **Visor de Respuestas**: Muestra respuesta JSON, headers y detalles de la solicitud
- ⚙️ **Configuración**: Edita la base URL y gestiona el token de autenticación
- 📚 **Presets Rápidos**: Botones predefinidos para endpoints comunes (Characters, Users)
- 💾 **Funciones Útiles**: Copiar respuesta y descargar JSON
- 📱 **Interfaz Responsiva**: Funciona en desktop y tablets

## 🚀 Instalación

### Requisitos
- Node.js 16+ y npm

### Pasos

```bash
# 1. Navega a la carpeta del proyecto
cd "Critical-Dice front"

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

## 📖 Uso

### 1. Autenticación
1. En la barra lateral izquierda, haz clic en el botón **🔐 Login**
2. Completa el formulario con:
   - **Email**: `admin@example.com` (o tu email)
   - **Password**: `password` (o tu contraseña)
   - **Device Name**: `React Client`
3. Haz clic en **Autenticar**
4. El token se guardará automáticamente y aparecerá como "✓ Activo"

### 2. Cambiar Base URL
En la sección **Configuración**, modifica el campo **Base URL** con tu URL:
- Valor por defecto: `http://localhost:8000/api/v1`

### 3. Hacer Solicitudes

#### Opción A: Usar Presets Rápidos
1. Selecciona una categoría (Characters o Users)
2. Haz clic en un preset (ej: "List All Characters")
3. Haz clic en **▶️ Enviar**

#### Opción B: Personalizar la Solicitud
1. Selecciona el **Método HTTP** (GET, POST, PATCH, DELETE)
2. Completa el **Endpoint** (ej: `/characters`)
3. Si es POST o PATCH, agrega el **Body** en JSON
4. Opcionalmente, agrega **Headers personalizados**
5. Haz clic en **▶️ Enviar**

### 4. Ver Respuestas
- El panel derecho muestra automáticamente:
  - **Status HTTP** (código y texto)
  - **Response Body** (JSON formateado)
  - **Headers** de la respuesta
  - **Timestamp** de la solicitud

### 5. Funciones Útiles
- **📋 Copiar Body**: Copia la respuesta JSON al portapapeles
- **⬇️ Descargar JSON**: Descarga la respuesta como archivo `.json`

## 📋 Endpoints Disponibles

### Authentication
- `POST /auth/login` - Iniciar sesión y obtener token
- `POST /auth/logout` - Cerrar sesión

### Characters (D&D)
- `GET /characters` - Listar todos los personajes
- `POST /characters` - Crear nuevo personaje
- `GET /characters/{id}` - Obtener un personaje específico
- `PATCH /characters/{id}` - Actualizar un personaje
- `DELETE /characters/{id}` - Eliminar un personaje

### Users
- `GET /users` - Listar todos los usuarios
- `POST /users` - Crear nuevo usuario
- `GET /users/{id}` - Obtener un usuario específico
- `PATCH /users/{id}` - Actualizar un usuario
- `DELETE /users/{id}` - Eliminar un usuario

## 🔒 Seguridad

- **Token**: Mostrado pero no editable (almacenado automáticamente)
- **Autenticación**: Requerida en todos los endpoints excepto `/auth/login`
- **CORS**: Asegúrate de que tu API permitir CORS desde `localhost:5173`

## 🛠️ Desarrollo

### Estructura del Proyecto
```
src/
├── components/
│   ├── Config.jsx           # Configuración y autenticación
│   ├── RequestBuilder.jsx   # Constructor de solicitudes
│   └── ResponseViewer.jsx   # Visor de respuestas
├── styles/
│   ├── index.css            # Estilos globales
│   ├── App.css              # Estilos de la app
│   ├── Config.css           # Estilos de Config
│   ├── RequestBuilder.css   # Estilos de RequestBuilder
│   └── ResponseViewer.css   # Estilos de ResponseViewer
├── App.jsx                  # Componente principal
└── main.jsx                 # Punto de entrada
```

### Comandos Disponibles
```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Crea la versión de producción
npm run preview  # Vista previa de la compilación
```

## 📝 Notas

- El token se almacena en memoria durante la sesión
- No se persiste en localStorage (se borra al recargar)
- Todos los campos son validados antes de enviar
- Los errores de conexión se muestran claramente

## 🐛 Troubleshooting

### "Requiere autenticación"
→ Haz login primero desde el botón 🔐 Login

### Error de CORS
→ Asegúrate de que tu API tenga CORS habilitado para `localhost:5173`

### Token expirado
→ Haz logout y login nuevamente

### Conexión rechazada
→ Verifica que la base URL sea correcta y que el servidor esté activo

## 📄 Licencia

Proyecto personal para testing de API

---

**¿Problemas?** Revisa la consola del navegador (F12) para más detalles de errores.
