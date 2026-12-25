# AGENTS.md

## Purpose

This file defines the development rules and technical guidelines for the Virtusa Clinic project. All developers and AI coding agents must follow these instructions.

## 1. General Rules

- Understand the existing project structure before making changes.
- Follow the existing coding style and architecture.
- Do not create unnecessary files, folders or dependencies.
- Do not modify unrelated modules.
- Keep code readable, reusable and maintainable.
- Do not assume a feature is complete without verification.

## 2. Module Guidelines

Keep each module focused on its assigned responsibility.

1. **Authentication & Patient Management:** Handle authentication, user identity and patient information.
2. **Clinic Management:** Manage clinic information and details.
3. **Doctor Management:** Manage doctor profiles and information.
4. **Scheduling & Availability:** Handle doctor schedules and availability.
5. **Appointment Management:** Manage appointment booking, updates and cancellations.
6. **Notifications:** Handle system and appointment notifications.
7. **Telehealth:** Support secure online consultations.
8. **Consultation Management:** Manage consultation information and records.
9. **Administration:** Handle administrative operations and access.

Avoid duplicating functionality between modules.

## 3. Frontend Rules

- Use React functional components and hooks.
- Use reusable components wherever possible.
- Keep API communication separate from UI components.
- Handle loading, error and empty states.
- Maintain consistent UI styling and responsive layouts.
- Never expose secrets or private credentials in frontend code.

## 4. Backend Rules

- Use Express.js and maintain a clear separation between routes, controllers and services.
- Validate incoming request data.
- Use appropriate HTTP status codes and consistent API responses.
- Handle errors centrally where possible.
- Keep database operations separate from route definitions.
- Never expose internal errors, passwords or sensitive information in API responses.

## 5. Oracle Database Rules

- Use the approved database schema and relationships.
- Follow existing table and column naming conventions.
- Define appropriate primary keys, foreign keys and constraints.
- Use bind variables for SQL queries.
- Never build SQL queries by directly concatenating user input.
- Manage database connections and transactions properly.
- Do not modify existing schema structures without reviewing their impact.
- Never commit database credentials.

## 6. Security Rules

- Hash passwords securely; never store plain-text passwords.
- Protect private routes and verify user permissions.
- Use secure authentication and authorization practices.
- Validate and sanitize user input.
- Protect patient and consultation information.
- Keep secrets in environment variables.
- Do not log passwords, tokens or sensitive patient data.

## 7. API Rules

- Use consistent REST API conventions.
- Use appropriate HTTP methods.
- Validate request parameters and payloads.
- Keep response structures consistent.
- Document significant API changes.

## 8. Code Quality and Verification

Before considering a change complete:

- Check for syntax and runtime errors.
- Test the affected functionality.
- Verify API and database integration where applicable.
- Check that existing functionality is not broken.

Available frontend checks:

```bash
cd frontend
npm run lint
npm run build
```

Start the backend for runtime verification:

```bash
cd backend
npm start
```

Do not claim tests or checks passed unless they were actually executed.

## 9. AI Coding Instructions

When working on this repository:

1. Inspect the relevant files before editing.
2. Understand existing dependencies and module relationships.
3. Make only the changes required for the task.
4. Follow all rules in this document.
5. Explain important changes and any required configuration.
6. Report errors or incomplete work honestly.

For Git branching, commits and pull requests, follow `CONTRIBUTING.md`.

---

**Important:** Maintain database integrity, application security and consistency across all modules.