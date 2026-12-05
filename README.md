# Organization Management System (OMS)

A full-stack **Organization Management System (OMS)** for managing organizations, employees, and organization documents.

> **Current Status:** Frontend MVP implemented with React + TypeScript using local mock data (`frontend/src/data/mockData.ts`). Backend API integration and documentation will be added here once the backend is created.

---

## Tech Stack (Frontend)

- **Framework:** React + TypeScript (Vite)
- **Routing:** React Router (`react-router-dom`)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

---

## Getting Started (Frontend)

```powershell
cd frontend
npm install
npm run dev
```

To create a production build:

```powershell
cd frontend
npm run build
```

---

## Frontend Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/dashboard` | **Dashboard** | System overview with summary cards (active organizations, employees, documents, recent events), quick actions, organization overview table, and recent activity feed. |
| `/organizations` | **Organizations List** | Browse, search, filter (All / Active / Inactive), paginate, create, edit, and archive/restore organizations. |
| `/organizations/:id` | **Organization Details** | View organization details with **Overview**, **Employees**, and **Documents** tabs, plus quick-add actions preselecting the organization. |
| `/employees` | **Employees List** | Browse, search by name/email, filter by organization and status, paginate, create, edit, and deactivate/reactivate employees. |
| `/employees/:id` | **Employee Details** | View employee profile and **Documents Created** tab; deactivating an employee preserves their authored documents. |
| `/documents` | **Documents List** | Browse, search, filter by organization/type/status, paginate, upload (mock), download (mock feedback), and archive/restore documents. |
| `/documents/:id` | **Document Details** | View document metadata, linked organization and author, download placeholder, edit metadata, and archive/restore actions. |
| `/settings` | **Settings** | Demo user profile and MVP notice (account, roles, and security settings to be added after backend authentication). |
