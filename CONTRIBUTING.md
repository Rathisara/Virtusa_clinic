# Contributing Guidelines

Welcome to the Healthcare Clinic Appointment & Telehealth Management Platform repository. Follow these team guidelines to keep collaboration smooth across our 6-developer team.

## Branching Strategy

- **`main`**: Protected integration branch. Keep `main` clean and deployable at all times. Do not commit directly to `main` once feature development begins.
- **Feature branches**: Create a branch from `main` for every task or module change:
  - `feature/<module>-<short-description>` (e.g., `feature/appointments-booking-api`)
  - `fix/<module>-<short-description>` (e.g., `fix/scheduling-slot-overlap`)
  - `docs/<short-description>` (e.g., `docs/oracle-erd-update`)

## Module Ownership & Modularity

- Keep changes scoped to your assigned module under `backend/src/modules/<module>/` and `frontend/src/pages/<role>/`.
- Follow the standard 5-file backend module pattern:
  - `<entity>.controller.js`
  - `<entity>.service.js`
  - `<entity>.repository.js`
  - `<entity>.routes.js`
  - `<entity>.validation.js`
- Coordinate with the team before modifying shared files (`backend/src/app.js`, `backend/src/config/`, `frontend/src/routes/`, or shared components).

## Commit Guidelines

Write clear, concise commit messages using the imperative mood:

- `feat(appointments): add appointment creation endpoint`
- `fix(patients): handle missing contact number validation`
- `docs(api): update postman collection for telehealth`
- `chore(backend): configure error handling middleware`

## Pull Request Checklist

1. Pull the latest `main` and rebase or merge cleanly into your feature branch.
2. Verify that no `.env` files, credentials, secrets, `node_modules/`, build outputs, or OS files are staged.
3. Verify that both frontend and backend start/build cleanly without regressions.
4. Keep PRs focused on a single feature or fix and request at least one teammate review before merging.

## Security & Secrets

- Never commit `.env` files, Oracle Database credentials, JWT secrets, or API keys.
- Use `.env.example` to document newly added environment variables with placeholder values only.
