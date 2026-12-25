# CONTRIBUTING.md

## Contribution Guidelines

All team members must follow this workflow when contributing to the Virtusa Clinic project.

## 1. Before Starting

- Make sure you have access to the GitHub repository.
- Clone the repository.
- Pull the latest changes from `main`.
- Understand the task before starting development.

```bash
git clone https://github.com/Rathisara/Virtusa_clinic.git
cd Virtusa_clinic
git checkout main
git pull origin main
```

## 2. Branch Naming

Do not work directly on the `main` branch.

Create a separate branch for every task.

**Format:**

```text
type/module/task-id-description
```

**Examples:**

```text
feature/appointments/TASK-014-booking
fix/auth/TASK-021-login-error
docs/project/TASK-030-update-readme
```

Use these branch types:

- `feature/` – New functionality
- `fix/` – Bug fixes
- `docs/` – Documentation changes
- `refactor/` – Code improvements

Create a branch:

```bash
git checkout -b feature/appointments/TASK-014-booking
```

## 3. Commit Guidelines

Use clear and meaningful commit messages.

**Format:**

```text
type(scope): short description
```

Examples:

```text
feat(appointments): implement appointment booking
fix(auth): resolve login validation issue
docs(readme): update project instructions
refactor(database): improve connection handling
```

Commit your changes:

```bash
git add .
git commit -m "feat(appointments): implement appointment booking"
```

## 4. Push Your Branch

```bash
git push -u origin feature/appointments/TASK-014-booking
```

## 5. Pull Request

After completing your task:

1. Open the GitHub repository.
2. Create a Pull Request from your branch into `main`.
3. Provide a clear title and description.
4. Mention the task or issue being addressed.
5. Request a team member to review the changes.
6. Resolve review comments before merging.

Do not merge your own changes without the required review.

## 6. Team Rules

- Never push directly to `main`.
- Do not commit `.env` files, credentials or private data.
- Do not overwrite another team member's work.
- Keep commits focused on one task.
- Inform the team about important changes.
- Resolve merge conflicts carefully.
- Keep your branch updated with the latest approved changes.

## 7. Final Checklist

Before creating a Pull Request:

- [ ] Changes are related to the assigned task.
- [ ] No unnecessary files or dependencies were added.
- [ ] No credentials or sensitive information are included.
- [ ] Relevant checks have been completed.
- [ ] Commit messages follow the agreed format.
- [ ] Changes are pushed to your own branch.

---

**Remember:** Every contribution must be reviewed before becoming part of the `main` branch.