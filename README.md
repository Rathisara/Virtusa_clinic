# Virtusa Clinic Management System

## About the Project

Virtusa Clinic is a web-based clinic management system designed to simplify clinic operations and improve patient care through a centralized platform.

The system supports patients, doctors, clinic staff and administrators.

## Main Modules

1. **Authentication & Patient Management** – User registration, login and patient profiles.
2. **Clinic Management** – Clinic details and management.
3. **Doctor Management** – Doctor profiles and information.
4. **Scheduling & Availability** – Doctor availability and schedules.
5. **Appointment Management** – Appointment booking and management.
6. **Notifications** – Important system and appointment notifications.
7. **Telehealth** – Online consultation support.
8. **Consultation Management** – Consultation records and details.
9. **Administration** – System and user management.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 19, Vite |
| Backend | Node.js, Express.js |
| Database | Oracle Database |
| Database Driver | Oracle `oracledb` |
| API Testing | Postman |
| Version Control | Git & GitHub |
| CI/CD | GitHub Actions (when configured) |

## Project Structure

```text
Virtusa_clinic/
├── frontend/       # React application
├── backend/        # Express API
├── database/       # Database scripts and SQL
├── postman/        # API testing collection
├── docs/           # Project documentation
├── README.md
├── AGENTS.md
└── CONTRIBUTING.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- Oracle Database access
- Code editor (VS Code recommended)

### 1. Clone the repository

```bash
git clone https://github.com/Rathisara/Virtusa_clinic.git
cd Virtusa_clinic
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure the required values.

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

Start the frontend:

```bash
npm run dev
```

## Environment Configuration

Do not commit `.env` files or expose credentials.

**Backend:** Configure the following in `backend/.env`:

- `NODE_ENV`
- `PORT`
- `CLIENT_URL`
- `ORACLE_USER`
- `ORACLE_PASSWORD`
- `ORACLE_CONNECT_STRING`
- Oracle pool settings
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

**Frontend:** Configure the following in `frontend/.env`:

- `VITE_APP_NAME`
- `VITE_API_BASE_URL`
- `VITE_TELEHEALTH_WS_URL`

Refer to the respective `.env.example` files for the complete configuration.

## Database

The project uses Oracle Database for centralized data storage. The backend connects through the Oracle Node.js driver.

Database scripts and schema documentation are maintained in the `database/` directory.

## Documentation

| File | Purpose |
|---|---|
| `README.md` | Project overview and setup |
| `AGENTS.md` | Technical and development instructions |
| `CONTRIBUTING.md` | Team collaboration and Git workflow |

## Repository

https://github.com/Rathisara/Virtusa_clinic