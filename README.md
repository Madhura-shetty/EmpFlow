# 👥 EmpFlow

EmpFlow is a full-featured **Employee Management System** built with React.js. It provides an HR team with a clean dashboard to track, search, filter, and manage employee records — backed by a REST API powered by JSON Server.

This project was built as a portfolio piece to demonstrate practical React skills: CRUD operations against a REST API, Context API state management, custom hooks, form validation, and a responsive, professional UI.

---

## ✨ Features

- 📊 **Dashboard** — Total employees, active employees, inactive employees, and department count at a glance
- 📋 **Employee List** — Responsive card grid with pagination (10 per page)
- 🔍 **Instant Search** — Search by employee name or employee ID as you type
- 🎚️ **Multi-Filtering** — Filter by department, status, and designation simultaneously
- 🧾 **Full CRUD**
  - Create a new employee via a validated form
  - View a complete employee profile
  - Edit existing employee records
  - Delete employees with a confirmation modal
- ✅ **Form Validation** — Required fields, email format, 10-digit phone number, positive salary
- 🔔 **Toast Notifications** — Feedback on every create/update/delete action
- 💀 **Loading Skeletons & Spinner** — Smooth loading states
- 📭 **Empty State** — Friendly message when no employees match search/filters
- ⬆️ **Scroll to Top Button**
- ⚠️ **Error Handling** — Graceful messages if the API is unreachable
- 🚫 **404 Page** — Custom not-found page for unknown routes
- 📱 **Fully Responsive** — Works cleanly on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Technology         | Purpose                              |
|---------------------|----------------------------------------|
| React.js            | UI library                             |
| React Router DOM    | Client-side routing                    |
| Context API         | Global employee state management       |
| Custom Hooks        | Search, filter & pagination logic (`useEmployees`) |
| Fetch API           | HTTP requests to the REST API          |
| JSON Server         | Mock REST API backend                  |
| CSS3                | Styling (no frameworks)                |

---

## 📦 Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/empflow.git
cd empflow
```

### 2. Install dependencies
```bash
npm install
```

This installs React, React Router DOM, and (as dev dependencies) `json-server` and `concurrently`.

### 3. Start the JSON Server (REST API)
In one terminal:
```bash
npm run server
```
This serves `db.json` at **http://localhost:8000**, exposing:
```
GET    /employees
GET    /employees/:id
POST   /employees
PUT    /employees/:id
DELETE /employees/:id
```

### 4. Start the React app
In a second terminal:
```bash
npm start
```
The app runs at **http://localhost:3000**.

### Or run both together
```bash
npm run dev
```
This uses `concurrently` to start JSON Server and the React dev server in one command.

---

## 📁 Folder Structure

```
empflow/
├── db.json
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── EmployeeCard.jsx
│   │   ├── EmployeeForm.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterBar.jsx
│   │   ├── ConfirmModal.jsx
│   │   ├── Pagination.jsx
│   │   ├── StatCard.jsx
│   │   ├── Spinner.jsx
│   │   ├── EmployeeSkeleton.jsx
│   │   ├── EmptyState.jsx
│   │   └── ScrollToTopButton.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Employees.jsx
│   │   ├── AddEmployee.jsx
│   │   ├── EditEmployee.jsx
│   │   ├── EmployeeDetails.jsx
│   │   └── NotFound.jsx
│   ├── context/
│   │   ├── EmployeeContext.jsx
│   │   └── ToastContext.jsx
│   ├── services/
│   │   └── api.js
│   ├── hooks/
│   │   └── useEmployees.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

---

## 📸 Screenshots

> _Add screenshots of your running application here._

| Dashboard | Employee List | Employee Details |
|-----------|----------------|--------------------|
| ![Dashboard](./screenshots/dashboard.png) | ![Employees](./screenshots/employees.png) | ![Details](./screenshots/details.png) |

---

## 🚀 Future Improvements

- Authentication and role-based access (Admin / HR / Employee)
- Sorting (by name, salary, joining date)
- Bulk import/export via CSV
- Attendance and leave tracking modules
- Dark mode toggle
- Unit and integration tests (Jest + React Testing Library)
- Replace JSON Server with a production backend (Node/Express + a real database)

---

## ✅ Resume Point Coverage

| Resume Point | Where it's implemented |
|---|---|
| React-based Employee Management System | Entire app — `App.jsx`, all pages under `src/pages/` |
| CRUD Operations | `services/api.js`, `context/EmployeeContext.jsx`, `AddEmployee.jsx`, `EditEmployee.jsx`, `EmployeeDetails.jsx` |
| Responsive User Interface | `styles/index.css` (grid layouts + media queries), mobile nav in `Navbar.jsx` |
| Employee Search | `SearchBar.jsx` + `hooks/useEmployees.js` |
| Employee Filtering | `FilterBar.jsx` + `hooks/useEmployees.js` (department, status, designation — combinable) |
| Form Validation | `components/EmployeeForm.jsx` |
| REST API Integration | `services/api.js` calling JSON Server endpoints (`GET`, `POST`, `PUT`, `DELETE`) |

---

## 📄 License

This project is open source and available for learning and portfolio purposes.
