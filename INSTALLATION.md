# 🚀 Instrucciones de Instalación y Ejecución

## Requisitos Previos

- **Node.js**: v16.0 o superior
- **npm**: v7.0 o superior
- **Browser moderno**: Chrome, Firefox, Edge, Safari

Verifica tu versión:
```bash
node --version
npm --version
```

## Paso 1: Instalar Dependencias

Abre PowerShell/Terminal en la carpeta del proyecto:

```powershell
cd "C:\Users\shado\Desktop\Critical-Dice front"
npm install
```

Esto creará una carpeta `node_modules/` con todas las dependencias.

**Tiempo estimado**: 2-3 minutos (depende de tu conexión)

## Paso 2: Iniciar el Servidor de Desarrollo

```powershell
npm run dev
```

Deberías ver algo como:
```
VITE v5.0.0  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

## Paso 3: Abrir en el Navegador

Abre tu navegador en:
```
http://localhost:5173
```

¡La aplicación debe cargar! 🎉

## Troubleshooting Común

### Error: "npm: No se reconoce"
**Solución**: Instala Node.js desde [nodejs.org](https://nodejs.org)

### Error: "Puerto 5173 ya está en uso"
**Solución 1**: Busca el proceso en el puerto
```powershell
netstat -ano | findstr :5173
# Anota el PID y máta el proceso:
taskkill /PID <PID> /F
```

**Solución 2**: Usa otro puerto
Edita `vite.config.js`:
```javascript
server: {
  port: 5174  // Cambia este número
}
```

### Error: "CORS error" al hacer requests
**Solución**: Tu API backend debe tener CORS habilitado:
```javascript
// Ejemplo en Express
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

### El token no se guarda
**Esto es normal**: El token se guarda en memoria durante la sesión.
Si necesitas persistencia, modifica `src/App.jsx` para usar `localStorage`.

## Comandos Disponibles

```powershell
# Desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Vista previa del build
npm run preview

# Limpiar node_modules (si hay problemas)
rm -r node_modules
npm install
```

## Verificar que Funciona

1. **Abre DevTools** (F12 o Cmd+Option+I)
2. **Vé a Console**
3. **Intenta hacer login**: Haz clic en 🔐 Login
4. **Deberías ver**: 
   - Token en el campo (no editable)
   - Sin errores en la consola
   - Status 200 o similar

## Estructura de Carpetas Generadas

```
node_modules/        ← Dependencias (NO toques)
.vite/              ← Cache de Vite (se auto-genera)
dist/               ← Build de producción (después de npm run build)
```

## Próximos Pasos

1. ✅ Instala dependencias (`npm install`)
2. ✅ Inicia el servidor (`npm run dev`)
3. ✅ Abre en navegador (`http://localhost:5173`)
4. ✅ Haz login
5. ✅ ¡Prueba los endpoints!

## Documentación del Proyecto

- 📄 **README.md** - Guía completa
- ⚡ **QUICKSTART.md** - Inicio rápido
- 📋 **PROJECT_STRUCTURE.md** - Estructura del código
- 🔧 **Este archivo** - Instalación

## Soporte

Si los comandos no funcionan:
1. Verifica tener Node.js instalado: `node -v`
2. Asegúrate de estar en la carpeta correcta: `pwd` o `cd`
3. Prueba borrar `node_modules` y reinstalar: `npm install`
4. Revisa la consola del navegador (F12) para errores

---

**¡Listo!** El servidor estará corriendo en `http://localhost:5173` 🎮
