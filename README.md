# Healthcare Clinic Appointment & Telehealth Management Platform

A modular full-stack platform for managing clinic appointments, doctor schedules, patient records, front-desk workflows, telehealth consultations, and clinic administration.

## Technology Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js + Express.js
- **Database:** Oracle Database (`oracledb`)
- **API Testing:** Postman
- **Version Control:** Git & GitHub

## Repository Organization

```text
├── frontend/          # React.js (Vite) client application
├── backend/           # Node.js + Express.js modular REST API
├── database/          # Oracle Database schema, migrations, seed, PL/SQL objects, and docs
├── postman/           # Postman API collections and environment templates
├── docs/              # Architecture, API, database, requirements, and team documentation
├── CONTRIBUTING.md    # Team Git workflow and collaboration guidelines
└── README.md          # Project overview and setup instructions
```

### Frontend Structure (`frontend/src/`)

- `assets/` — Images, icons, and global stylesheets
- `components/` — Reusable UI components (`common`, `layout`, `forms`)
- `pages/` — Role-oriented views (`authentication`, `patient`, `doctor`, `frontdesk`, `admin`)
- `services/` — API client and HTTP service integrations
- `hooks/` — Custom React hooks
- `context/` — React Context providers
- `routes/` — Application route definitions and guards
- `utils/` — Helper utilities
- `constants/` — Frontend constants and configuration keys

### Backend Structure (`backend/src/`)

- `config/` — Environment loading (`environment.js`) and Oracle DB pool configuration (`database.js`)
- `modules/` — Domain-isolated modules (`authentication`, `patients`, `clinics`, `doctors`, `scheduling`, `appointments`, `notifications`, `telehealth`, `consultations`, `administration`), each structured with:
  - `<module>.controller.js`
  - `<module>.service.js`
  - `<module>.repository.js`
  - `<module>.routes.js`
  - `<module>.validation.js`
- `middleware/` — Shared Express middleware
- `routes/` — Central API router registration
- `utils/` — Shared backend utilities
- `validators/` — Common validation helpers
- `constants/` — Shared constants and status codes

## Basic Setup Instructions

### Prerequisites

- Node.js (v20+ recommended) and npm
- Access to an Oracle Database instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Rathisara/Virtusa_clinic.git
cd Virtusa_clinic
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 3. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `backend/.env` with your local Oracle Database connection details (`ORACLE_USER`, `ORACLE_PASSWORD`, `ORACLE_CONNECT_STRING`) before connecting to the database. Never commit `.env` files to version control.
