# Backend EXPOCENFO 2025 - Sistema de Autenticación Biométrica

## 🎯 Descripción del Proyecto

Este backend es parte del proyecto de **EXPOCENFO 2025**, diseñado para manejar un sistema de autenticación biométrica inteligente. El sistema funciona como un intermediario entre dispositivos IoT (ESP32), procesamiento de IA (Raspberry Pi) y la interfaz de usuario (Frontend).

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Raspberry Pi  │    │      ESP32      │    │     Backend     │    │    Frontend     │
│                 │    │                 │    │    (Node.js)    │    │     (Web)       │
│   • Procesa IA  │◄──►│  • Captura datos│◄──►│                 │◄──►│                 │
│   • Reconocimiento│    │  • Sensores     │    │ • API REST      │    │ • Dashboard     │
│   • Autorización│    │  • WiFi/BLE     │    │ • Base de datos │    │ • Gestión users │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Flujo de Funcionamiento

1. **Raspberry Pi**: Ejecuta algoritmos de IA para el reconocimiento biométrico y determina si una persona está autorizada
2. **ESP32**: Captura los datos biométricos y recibe la respuesta de autorización de la Raspberry Pi
3. **Backend**: Procesa y almacena las respuestas de autorización, proporciona API para el frontend
4. **Frontend**: Presenta la información de manera amigable al usuario final

## 🚀 Características

- ✅ API RESTful para gestión de usuarios autorizados
- ✅ Procesamiento de respuestas de autorización desde ESP32
- ✅ Integración con base de datos MySQL
- ✅ Middleware de autenticación y validación
- ✅ Logs de acceso en tiempo real
- ✅ Arquitectura modular y escalable

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MySQL** - Base de datos
- **dotenv** - Gestión de variables de entorno
- **Nodemon** - Desarrollo con hot-reload

## 📁 Estructura del Proyecto

```
CenfotecBackendAestetic/
├── index.js                    # Punto de entrada de la aplicación
├── package.json                # Dependencias y scripts
├── README.md                   # Documentación del proyecto
└── src/
    ├── config/
    │   └── DbService.js        # Configuración de base de datos
    ├── controllers/
    │   └── UserController.js   # Lógica de controladores
    ├── models/
    │   └── UserModel.js        # Modelos de datos
    ├── routes/
    │   ├── index.js            # Rutas principales
    │   └── user.routes.js      # Rutas de usuarios
    └── services/
        └── UserService.js      # Lógica de negocio
```

## ⚙️ Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- MySQL (versión 8.0 o superior)
- ESP32 configurado
- Raspberry Pi con modelo de IA

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd CenfotecBackendAestetic
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crear un archivo `.env` en la raíz del proyecto:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=expocenfo_auth
   ESP32_API_KEY=your_esp32_key
   ```

4. **Configurar la base de datos**
   ```sql
   CREATE DATABASE expocenfo_auth;
   -- Ejecutar scripts de migración (crear tablas necesarias)
   ```

5. **Iniciar el servidor**
   ```bash
   # Modo desarrollo
   npm run dev
   
   # Modo producción
   npm start
   ```

## 🔌 API Endpoints

### Usuarios
- `GET /api/users` - Obtener todos los usuarios autorizados
- `POST /api/users` - Registrar nuevo usuario autorizado
- `PUT /api/users/:id` - Actualizar información de usuario
- `DELETE /api/users/:id` - Eliminar usuario del sistema

### Autenticación (ESP32)
- `POST /api/auth/verify` - Verificar autorización desde ESP32
- `GET /api/auth/logs` - Obtener logs de acceso
- `POST /api/auth/register-attempt` - Registrar intento de acceso

## 🔧 Integración con ESP32

El backend está diseñado para recibir peticiones HTTP del ESP32 con el siguiente formato:

```json
{
  "device_id": "ESP32_001",
  "user_data": "biometric_hash",
  "timestamp": "2025-08-19T10:30:00Z",
  "raspberry_response": {
    "authorized": true,
    "confidence": 0.95,
    "user_id": "12345"
  }
}
```

## 🌐 Comunicación con Raspberry Pi

La Raspberry Pi procesa los datos biométricos y envía la respuesta al ESP32, que posteriormente la transmite al backend para su procesamiento y almacenamiento.

## 📊 Base de Datos

### Tabla de Usuarios Autorizados
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    biometric_hash VARCHAR(512) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Tabla de Logs de Acceso
```sql
CREATE TABLE access_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    device_id VARCHAR(50),
    authorized BOOLEAN,
    confidence FLOAT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 🚦 Estados de Respuesta

- `200 OK` - Operación exitosa
- `201 Created` - Usuario creado correctamente
- `400 Bad Request` - Datos inválidos
- `401 Unauthorized` - Acceso no autorizado
- `404 Not Found` - Recurso no encontrado
- `500 Internal Server Error` - Error del servidor

## 🔒 Seguridad

- Validación de datos de entrada
- Hash de datos biométricos
- Logs de auditoría
- Rate limiting para API endpoints
- Autenticación por API Key para ESP32

## 🧪 Testing

```bash
# Ejecutar tests (cuando estén implementados)
npm test

# Test de cobertura
npm run test:coverage
```

## 📈 Monitoreo

El sistema incluye logs detallados para:
- Intentos de autenticación
- Errores del sistema
- Comunicación con dispositivos IoT
- Rendimiento de la API

## 🤝 Contribución

Este proyecto es parte de EXPOCENFO 2025. Para contribuir:

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir un Pull Request

## 📞 Soporte

Para soporte técnico durante EXPOCENFO 2025:
- Email: soporte@expocenfo2025.cr
- Slack: #backend-support

## 📄 Licencia

Este proyecto es parte de EXPOCENFO 2025 - Universidad Cenfotec

---

**EXPOCENFO 2025** - Innovación en Sistemas de Autenticación Biométrica 🎓✨
