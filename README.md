# 🚀 Dynamic Multi-Database Backend (Next.js App Router)

Este es un proyecto de backend preparado para producción, construido con **Next.js (App Router)** y JavaScript. Implementa una **Arquitectura Limpia** (Controllers, Services, Repositories) y soporta la selección dinámica de bases de datos (**MySQL, MongoDB, Firebase, Supabase**) a través de cabeceras en las peticiones HTTP.

---

## 🏗️ Arquitectura del Sistema

El backend sigue el **Patrón Repositorio** y una arquitectura de capas para desacoplar la lógica de negocio del motor de datos:

*   **`app/api/`**: Contiene los manejadores de rutas (Route Handlers) de Next.js.
*   **`src/controllers/`**: Gestiona las peticiones HTTP entrantes, estandariza respuestas y captura errores.
*   **`src/services/`**: Contiene la lógica de negocio pura de cada entidad.
*   **`src/repositories/`**: Gestiona las interacciones con las bases de datos.
    *   `repository.factory.js`: Instancia la clase de repositorio correcta según el motor solicitado.
*   **`src/middleware/databaseSelector.js`**: Lee la cabecera `x-database` e inyecta los repositorios adecuados en el flujo de la petición.
*   **`src/utils/response.js`**: Estandariza todas las respuestas de la API en un formato JSON consistente.

---

## 📊 Estado de Implementación

Actualmente, el soporte para los diferentes motores varía según la entidad:

| Entidad | MySQL | MongoDB | Firebase | Supabase |
| :--- | :---: | :---: | :---: | :---: |
| **Customers** | ✅ | ✅ | ✅ | ✅ |
| **Employees** | ✅ | ⏳ | ⏳ | ⏳ |
| **Orders** | ✅ | ⏳ | ⏳ | ⏳ |
| **Products** | ✅ | ⏳ | ⏳ | ⏳ |
| **Suppliers** | ✅ | ⏳ | ⏳ | ⏳ |
| **Purchase Orders** | ✅ | ⏳ | ⏳ | ⏳ |

> *Leyenda: ✅ Implementado | ⏳ Estructura lista (pendiente repositorio)*

---

## 🚀 Inicio Rápido

### 1. Requisitos
*   [Node.js](https://nodejs.org/) (v18 o superior recomendado)
*   npm (Node Package Manager)

### 2. Instalación
```bash
npm install
```

### 3. Configuración de Entorno
Crea un archivo `.env` en la raíz del proyecto basándote en la siguiente configuración:

```env
# MySQL Configuration
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=tu_password
MYSQL_DATABASE=northwind

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/northwind

# Firebase Configuration
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_CLIENT_EMAIL=tu_client_email
FIREBASE_PRIVATE_KEY="tu_private_key"

# Supabase Configuration
SUPABASE_URL=tu_supabase_url
SUPABASE_KEY=tu_supabase_key
```

### 4. Ejecución
```bash
npm run dev
```
El servidor se iniciará en `http://localhost:3000`.

---

## 📡 Uso de la API y Selección Dinámica

Para seleccionar la base de datos de forma dinámica, debes pasar la cabecera **`x-database`** en tus peticiones HTTP.

**Valores permitidos:** `mysql`, `mongodb`, `firebase`, `supabase`. (Por defecto: `mysql`).

### Formato de Respuesta Estándar
```json
{
  "statusCode": 200,
  "success": true,
  "message": "Operación exitosa",
  "data": [],
  "errors": null
}
```

### Ejemplos de Endpoints

#### GET Todos los Productos (Usando MySQL)
```http
GET /api/products
Header: x-database: mysql
```

#### POST Crear un Cliente (Usando MongoDB)
```http
POST /api/customers
Header: x-database: mongodb
Body: { "company": "Dev Co", "first_name": "John", ... }
```

---

## 🛠️ Cómo Extender el Proyecto
Para añadir soporte completo de MongoDB, Firebase o Supabase a una entidad (ej. `Products`):
1.  Crea la implementación específica en `src/repositories/[motor]/products.repository.js`.
2.  Asegúrate de que herede de la interfaz correspondiente (si existe).
3.  Actualiza `src/repositories/repository.factory.js` para instanciar la nueva clase bajo el `switch case` del motor correspondiente en lugar de devolver `null`.
