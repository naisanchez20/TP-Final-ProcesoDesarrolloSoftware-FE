# eScrims — Frontend

Panel web **mobile-first** para el sistema **eScrims**: plataforma universitaria de organización de scrims (partidas amistosas) de eSports — Valorant, League of Legends y CS2.

Este proyecto es el entregable de **app móvil / panel web** del TP de **Proceso de Desarrollo de Software (UADE)**. Consume la API REST del backend Java + Spring Boot ubicado en la carpeta padre del repositorio.

---

## Inicio rápido (resumen)

### Backend (terminal 1)

```bash
cd ..
docker compose up -d postgres broker
mvn spring-boot:run
```

Backend disponible en: **http://localhost:8081**

### Frontend (terminal 2)

```bash
cd escrims-frontend
npm install
```

Crear o editar `.env` en la raíz del frontend:

```env
VITE_API_URL=http://localhost:8081
VITE_USE_MOCK=false
```

```bash
npm run dev
```

Frontend disponible en: **http://localhost:5173**

> **Acceder:** `http://localhost:8081/swagger-ui/index.html`

---

## Integración con el backend

### Arquitectura de comunicación

```
┌─────────────────┐     HTTP/JSON      ┌──────────────────────────────┐
│  escrims-       │  ───────────────►  │  Spring Boot (puerto 8081)   │
│  frontend       │  /v1/api/auth/*    │  AuthController              │
│  (puerto 5173)  │  /v1/api/scrims/*  │  ScrimController             │
└─────────────────┘                    └──────────────────────────────┘
         │                                        │
         │  Pages → Services → Axios              │  Controller → Facade → Service
         └────────────────────────────────────────┘
```

- **Base URL de la API:** `{VITE_API_URL}/v1/api` (configurado en `src/config/axiosConfig.ts`).
- **CORS:** habilitado en el backend para `http://localhost:5173` y `http://127.0.0.1:5173`.

### Autenticación

El backend usa **Spring Security con headers**, no solo el token JWT:

| Header | Origen | Uso |
|--------|--------|-----|
| `Authorization: Bearer <token>` | Login → `localStorage` | Token JWT devuelto por el backend |
| `X-User-Name` | Sesión del usuario | Username del jugador logueado |
| `X-User-Role` | Sesión del usuario | Rol (`USER` por defecto) |

Estos headers los agrega el interceptor de Axios (`axiosConfig.ts`). La sesión se persiste en `authUtils.ts` al hacer login (decodifica el JWT para obtener username y rol).

Sin `X-User-Name` y `X-User-Role`, las rutas protegidas (ej. `GET /scrims`) responden **403 Forbidden**.

### Endpoints consumidos por el frontend

| Servicio | Método | Path | Notas |
|----------|--------|------|-------|
| `authService` | `POST` | `/auth/register` | Requiere header `X-User-Role: USER` |
| `authService` | `POST` | `/auth/login` | Devuelve `token` y `mensaje` |
| `authService` | `POST` | `/auth/verify-email?username=&token=` | Tras el registro, con headers de auth |
| `scrimService` | `GET` | `/scrims` | Lista con filtros opcionales (`juego`, `region`, etc.) |
| `scrimService` | `POST` | `/scrims` | Crear lobby |
| `scrimService` | `POST` | `/scrims/{id}/postular` | Postularse a un scrim |
| `scrimService` | `POST` | `/scrims/{id}/confirmar` | Confirmar participación |
| `scrimService` | `POST` | `/scrims/{id}/iniciar` | Iniciar scrim |
| `scrimService` | `POST` | `/scrims/{id}/finalizar` | Finalizar scrim |
| `scrimService` | `POST` | `/scrims/{id}/cancelar` | Cancelar scrim |
| `reportService` | `POST` | `/scrims/{id}/reportes` | Reportar jugador |



### Modo mock vs backend real

| `VITE_USE_MOCK` | Comportamiento |
|-----------------|----------------|
| `true` | Datos en memoria (`src/mocks/`). No llama al backend. |
| `false` | Consume la API real en `VITE_API_URL`. **Usar para demo integrada.** |

### Ciclo de vida del scrim (integrado)

Estados del backend: `Buscando` → `Lobby armado` → `Confirmado` → `En juego` → `Finalizado` / `Cancelado`.

Para completar el flujo en la UI hace falta **llenar el lobby** (ej. scrim 1v1 con 2 jugadores: host + un guest que se postule). Con un solo usuario podés crear, ver el dashboard y cancelar; postular/confirmar/iniciar requiere el cupo completo.

### Limitaciones conocidas (sin cambios en backend)

| Funcionalidad | Estado en modo real |
|---------------|---------------------|
| Dashboard, login, registro, crear scrim | Integrado |
| Postular, confirmar, iniciar, cancelar | Integrado |
| Estadísticas (`/statistics`) | Pantalla vacía: el backend no expone `GET` de estadísticas |
| Listado de reportes | Vacío fuera de mock |
| Finalizar / reportar tras iniciar | Pueden fallar según estado del scrim en backend |




## Stack tecnológico

| Tecnología | Versión | Rol |
|------------|---------|-----|
| React | 19 | Biblioteca de UI |
| Vite | 6 | Bundler y servidor de desarrollo |
| TypeScript | 5.8 | Tipado estático |
| Material UI | 6 | Componentes visuales (tema oscuro eSports) |
| React Router | 7 | Navegación SPA |
| Axios | 1.8 | Cliente HTTP hacia el backend |

---

## Estructura del proyecto

```
escrims-frontend/
├── public/                  # Assets estáticos
├── src/
│   ├── config/              # Axios, interceptores, detección de mock
│   ├── constants/           # Rutas, juegos, regiones, rangos
│   ├── context/             # AuthContext (sesión global)
│   ├── theme/               # Tema Material UI
│   ├── models/              # Interfaces TypeScript (= entidades Java)
│   ├── mocks/               # Datos de prueba en memoria
│   ├── services/            # Capa de acceso a API
│   ├── utils/               # authUtils, apiResponseUtils
│   ├── components/          # UI reutilizable
│   ├── pages/               # Pantallas (una por ruta)
│   ├── routes/              # Configuración React Router
│   ├── App.tsx
│   └── main.tsx
├── .env
├── package.json
└── vite.config.ts
```

---

## Rutas de la aplicación

| Ruta | Pantalla | Requiere login |
|------|----------|----------------|
| `/login` | Inicio de sesión | No |
| `/register` | Registro de jugador | No |
| `/dashboard` | Lista de scrims | Sí |
| `/scrims/create` | Crear scrim | Sí |
| `/scrims/:id` | Detalle y acciones | Sí |
| `/my-scrims` | Mis partidas | Sí |
| `/reports` | Reportar jugador | Sí |
| `/statistics` | Estadísticas post-partida | Sí |

---

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | URL base del backend (sin `/v1/api`) | `http://localhost:8081` |
| `VITE_USE_MOCK` | `true` = datos locales; `false` = API real | `false` |

---

## Comandos útiles

```bash
npm run dev
npm run build
npm run preview
npm run lint
bash scripts/integration-test.sh
```
