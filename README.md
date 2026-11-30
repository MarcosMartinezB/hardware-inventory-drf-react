# ⚡ Full-Stack RESTful API & Inventory App — Django REST Framework + React

<p align="center">
  <a href="#español">🇪🇸 Español</a> •
  <a href="#english">🇬🇧 English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Django_REST_Framework-A30000?style=for-the-badge&logo=django&logoColor=white" alt="DRF" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
</p>

---

<a id="español"></a>
## 🇪🇸 Español

### Resumen del Proyecto
Aplicación web **Full-Stack desacoplada** para la gestión de inventario de componentes y repuestos de computación. Implementa una **API RESTful** con **Django REST Framework (DRF)** y **MySQL** en el backend, consumida por una Single Page Application (SPA) desarrollada en **React 19 + Vite**.

### Arquitectura y Endpoints de la API

| Método HTTP | Endpoint | Descripción |
|---|---|---|
| `GET` | `/computacion/` | Lista todos los componentes registrados en formato JSON. |
| `POST` | `/computacion/` | Registra un nuevo componente validado mediante `ComputacionSerializer`. |
| `GET` | `/computacion/<id>/` | Obtiene el detalle de un componente por su ID. |
| `PUT` | `/computacion/<id>/` | Actualiza un componente existente. |
| `DELETE` | `/computacion/<id>/` | Elimina un componente por su ID. |
| `GET` | `/ruta_json/` | Endpoint JSON directo de listado de componentes. |

### Estructura del Repositorio
```text
ApiRestfull-BackendandFrontend/
├── eva3_api_mm/                    # Backend Django + Django REST Framework
│   ├── computacion/                # App con modelo, serializer y vistas API
│   ├── eva3_api_mm/                # Configuración del proyecto (settings, urls, CORS)
│   ├── requirements.txt            # Dependencias Python
│   ├── .env.example                # Plantilla de variables de entorno
│   └── manage.py
└── eva_react_mm/                   # Frontend React 19 + Vite
    ├── src/components/
    │   ├── DAO_API.js              # Capa de consumo de la API REST
    │   ├── FormRegistrar.jsx       # Formulario de registro/edición
    │   ├── ListarComputacion.jsx   # Tabla de listado y acciones CRUD
    │   └── Menu.jsx                # Navegación con React Router
    └── package.json
```

### Instalación y Ejecución Local

#### 1. Backend (Django REST Framework)
```bash
cd eva3_api_mm
python -m venv venv
venv\Scripts\activate          # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env           # Ajusta tus credenciales de MySQL si es necesario
python manage.py migrate
python manage.py runserver
```

#### 2. Frontend (React + Vite)
```bash
cd eva_react_mm
npm install
npm run dev
```
La interfaz quedará disponible en `http://localhost:5173` conectada al backend en `http://127.0.0.1:8000`.

---

<a id="english"></a>
## 🇬🇧 English

### Project Overview
**Decoupled Full-Stack** web application for managing a computer hardware & spare parts inventory. It pairs a **Django REST Framework (DRF)** + **MySQL** RESTful API backend with a **React 19 + Vite** Single Page Application frontend.

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| `GET` | `/computacion/` | List all registered hardware components in JSON. |
| `POST` | `/computacion/` | Create a new component validated via `ComputacionSerializer`. |
| `GET` | `/computacion/<id>/` | Retrieve component details by ID. |
| `PUT` | `/computacion/<id>/` | Update an existing component. |
| `DELETE` | `/computacion/<id>/` | Delete a component by ID. |
| `GET` | `/ruta_json/` | Direct JSON listing endpoint. |

### Repository Structure
```text
ApiRestfull-BackendandFrontend/
├── eva3_api_mm/                    # Django + Django REST Framework Backend
│   ├── computacion/                # App with model, serializer & API views
│   ├── eva3_api_mm/                # Project settings, URLs & CORS config
│   ├── requirements.txt            # Python dependencies
│   ├── .env.example                # Environment variables template
│   └── manage.py
└── eva_react_mm/                   # React 19 + Vite Frontend
    ├── src/components/
    │   ├── DAO_API.js              # REST API client layer
    │   ├── FormRegistrar.jsx       # Registration/edit form
    │   ├── ListarComputacion.jsx   # CRUD listing view
    │   └── Menu.jsx                # React Router navigation
    └── package.json
```

### Local Setup

#### 1. Backend (Django REST Framework)
```bash
cd eva3_api_mm
python -m venv venv
venv\Scripts\activate          # Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env           # Update MySQL credentials as needed
python manage.py migrate
python manage.py runserver
```

#### 2. Frontend (React + Vite)
```bash
cd eva_react_mm
npm install
npm run dev
```
The frontend runs at `http://localhost:5173` and communicates with the backend at `http://127.0.0.1:8000`.

---

### Autor / Author
**Marcos Sebastián Martínez Bravo** — Analista Programador | Data Analytics & Backend Development  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/marcos-martinez-098955271/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/MarcosMartinezB)
