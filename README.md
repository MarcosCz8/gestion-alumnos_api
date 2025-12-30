# 📚 Gestión de Alumnos API

API REST desarrollada con **Node.js y Express** para la gestión de alumnos.
Permite crear, listar, actualizar y eliminar alumnos desde una base de datos.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- JavaScript
- Git / GitHub

---

## 📁 Estructura del proyecto

gestion-alumnos-api/
│
├── src/
│ ├── controllers/
│ │ └── alumnos.controller.js
│ ├── routes/
│ │ └── alumnos.routes.js
│ ├── db/
│ │ └── conexion.js
│ └── app.js
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore


---

## ⚙️ Instalación y uso

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/MarcosCz8/gestion-alumnos_api.git
cd gestion-alumnos_api

2️⃣ Instalar dependencias
npm install

3️⃣ Configurar variables de entorno

Crear un archivo .env en la raíz del proyecto:

DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=gestion_alumnos
DB_PORT=5432
PORT=3000

4️⃣ Ejecutar el servidor
npm start


O en modo desarrollo:

npm run dev

📌 Endpoints principales
🔹 Obtener todos los alumnos
GET /alumnos

🔹 Obtener alumno por ID
GET /alumnos/:id

🔹 Crear alumno
POST /alumnos

🔹 Actualizar alumno
PUT /alumnos/:id

🔹 Eliminar alumno
DELETE /alumnos/:id

🧠 Autor

Marcos Cardozo
GitHub: https://github.com/MarcosCz8

📌 Estado del proyecto

✅ En desarrollo


---

## ⬆️ Subir el README a GitHub
Después de crearlo:

```bash
git add README.md
git commit -m "Agrega README con documentación del proyecto"
git push
