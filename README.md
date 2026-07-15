# Task Manager Application

<div align="center">
  <img height="500" src="https://drive.google.com/uc?export=view&id=1Ua34zsFmECERrHtWdBoG7xQ4AHGlW7gh" />
</div>

---

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Dependencies](#project-dependencies)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Acknowledgments](#acknowledgments)
- [Live Links](#live-links)

---

<h2 id="overview">🔍 Overview</h2>

The **Task Manager Application** is an all-in-one solution for managing daily tasks effectively. It allows users to add, edit, delete, and organize tasks using a smooth drag-and-drop feature. Tasks are categorized into three clear sections: **To-Do**, **In Progress**, and **Done**, making it easy to monitor progress and stay productive through a user-friendly interface inspired by neumorphic design.

Unlike standard dashboards, it boasts soft, extruded card layouts, inset forms, and smooth drop shadows that react naturally to user interactions. Drag-and-drop task movement is powered by `@hello-pangea/dnd`, while the application's data layer utilizes optimistic updates via **React Query (TanStack)** and **Axios** to sync task state instantly to a MongoDB database.

---

<h2 id="features">✨ Features</h2>

| Feature | Description |
| :--- | :--- |
| 🔐 **Google Authentication** | Secure sign-in via Firebase Authentication (Google OAuth) |
| 🎯 **Drag & Drop Board** | Move task cards between To-Do, In Progress, and Done columns |
| 📝 **Full Task CRUD** | Add, edit, delete and reorder tasks. Titles are capped at 50 chars, descriptions at 200 |
| 📅 **Due Dates** | Set deadlines; overdue tasks display colour-coded warnings |
| ⚡ **Optimistic Updates** | UI responds instantly on mutations before server confirmation |
| 🪵 **Activity Log** | Tracks all board actions (task created, moved, deleted) and saves them to the database |
| 🌗 **Dark / Light Mode** | Full neumorphic theme toggling with preserved shadow aesthetics |
| 📱 **Responsive Design** | Fully optimized layout for desktop, tablet, and mobile viewports |
| 💾 **Session Persistence** | All tasks are stored in MongoDB and persist across page reloads and sessions |

---

<h2 id="technology-stack">🛠️ Technology Stack</h2>

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, Tailwind CSS, DaisyUI |
| **Drag & Drop** | @hello-pangea/dnd |
| **State & Data Fetching** | TanStack React Query v5, Axios |
| **Real-time** | Socket.IO Client |
| **Authentication** | Firebase Authentication (Google Sign-In) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **Hosting** | Firebase Hosting (Frontend), Vercel (Backend) |

---

<h2 id="project-dependencies">📦 Project Dependencies</h2>

All dependencies are defined in [`package.json`](./package.json). The key packages are listed below:

| Package | Version | Purpose |
| :--- | :---: | :--- |
| `react` | `^19.2.1` | Core UI library |
| `react-dom` | `^19.2.1` | DOM rendering engine |
| `react-router-dom` | `^7.1.1` | Client-side routing |
| `@tanstack/react-query` | `^5.66.9` | Server state management and caching |
| `axios` | `^1.7.9` | HTTP API client |
| `socket.io-client` | `^4.8.1` | Real-time WebSocket communication |
| `@hello-pangea/dnd` | `^18.0.1` | Drag-and-drop board columns |
| `firebase` | `^11.1.0` | Firebase SDK (Authentication) |
| `tailwindcss` | `^3.4.17` | Utility-first CSS framework |
| `daisyui` | `^4.12.23` | Tailwind component library |
| `react-hook-form` | `^7.54.2` | Form state management and validation |
| `sweetalert2` | `^11.15.10` | Modal alert dialogs |
| `react-toastify` | `^11.0.2` | Toast notifications |
| `react-datepicker` | `^8.1.0` | Date picker for due dates |
| `motion` | `^12.4.4` | Layout and transition animations |
| `gsap` | `^3.12.7` | Advanced timeline animations |
| `aos` | `^2.3.4` | Scroll-triggered entrance animations |
| `lucide-react` | `^0.475.0` | Icon library |
| `react-icons` | `^5.4.0` | Multi-pack icon library |

---

<h2 id="project-structure">📁 Project Structure</h2>

```
neumorphic-task-management-app-client/
├── src/
│   ├── components/
│   │   ├── ActivityLog/
│   │   │   ├── ActivityLog.jsx
│   │   │   └── FetchLogs.jsx
│   │   ├── DroppableColumn/
│   │   │   └── DroppableColumn.jsx
│   │   ├── SocialLogin/
│   │   │   └── SocialLogin.jsx
│   │   ├── TaskBoard/
│   │   │   └── TaskBoard.jsx
│   │   ├── TaskCard/
│   │   │   └── TaskCard.jsx
│   │   └── WelcomePage/
│   │       └── WelcomePage.jsx
│   ├── firebase/
│   │   └── firebase.config.js
│   ├── hooks/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Shared/
│   │   └── SignUp/
│   ├── providers/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.local           ← your environment variables (not committed)
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

<h2 id="getting-started">🚀 Getting Started</h2>

### Prerequisites

- **Node.js** `>= 18`
- A **Firebase project** with Google Sign-In enabled
- Access to the **backend API** (or run the server locally)

### Installation

1. **Clone the repository**

   ```sh
   git clone https://github.com/mdashraful24/neumorphic-task-management-app-client.git
   cd neumorphic-task-management-app-client
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Configure environment variables**

   See the [Configuration](#configuration) section below.

4. **Start the development server**

   ```sh
   npm run dev
   ```

   The app will be available at **`http://localhost:5173`**.

---

<h2 id="configuration">⚙️ Configuration</h2>

Create a `.env.local` file in the project root. The variable names must match exactly as used in `src/firebase/firebase.config.js`:

```env
# Backend API URL
VITE_API_URL=https://task-management-server-opal-xi.vercel.app

# Firebase credentials (from your Firebase project settings)
VITE_apiKey=YOUR_FIREBASE_API_KEY
VITE_authDomain=YOUR_FIREBASE_AUTH_DOMAIN
VITE_projectId=YOUR_FIREBASE_PROJECT_ID
VITE_storageBucket=YOUR_FIREBASE_STORAGE_BUCKET
VITE_messagingSenderId=YOUR_FIREBASE_MESSAGING_SENDER_ID
VITE_appId=YOUR_FIREBASE_APP_ID
```

> [!CAUTION]
> Never commit `.env.local` to version control. It is already listed in `.gitignore`.

---

<h2 id="usage">🖥️ Usage</h2>

1. **Sign In** — Click *Sign in with Google* on the welcome page.
2. **Add a Task** — Click **Add New Task**, fill in the title, category, due date, and optional description, then submit.
3. **Drag & Drop** — Grab any task card and drop it into a different column to update its status.
4. **Edit** — Click the edit icon on a card to open the edit form and update its details.
5. **Delete** — Click the delete icon and confirm the prompt to permanently remove a task.
6. **Activity Log** — Click **Show Activity Logs** at the bottom of the board to view the audit trail.

---

<h2 id="api-endpoints">🔌 API Endpoints</h2>

Base URL: `https://task-management-server-opal-xi.vercel.app`

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/tasks/:email` | Fetch all tasks for a user |
| `POST` | `/tasks` | Create a new task |
| `PATCH` | `/tasks/:id` | Update a task (title, description, category, order, due date) |
| `DELETE` | `/tasks/:id` | Delete a task |
| `POST` | `/activity-logs` | Save a new activity log entry |
| `GET` | `/activity-logs/:email` | Retrieve activity log history for a user |

---

<h2 id="acknowledgments">🙏 Acknowledgments</h2>

- [Firebase](https://firebase.google.com/) — Authentication and client hosting
- [MongoDB Atlas](https://www.mongodb.com/atlas) — Cloud database
- [React](https://react.dev/) & [Vite](https://vitejs.dev/) — Frontend framework and build tool
- [TanStack Query](https://tanstack.com/query) — Server state management
- [Tailwind CSS](https://tailwindcss.com/) & [DaisyUI](https://daisyui.com/) — UI styling
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) — Drag-and-drop functionality

---

<h2 id="live-links">🌍 Live Links</h2>

| Resource | Link |
| :--- | :--- |
| 🚀 **Live App (Primary)** | [neumorphictaskmanager.web.app](https://neumorphictaskmanager.web.app/) |
| 🔗 **Live App (Mirror)** | [neumorphictaskmanager.firebaseapp.com](https://neumorphictaskmanager.firebaseapp.com/) |
| ⚙️ **Backend API** | [task-management-server on Vercel](https://task-management-server-opal-xi.vercel.app/) |
| 📦 **Client Repository** | [GitHub — neumorphic-task-management-app-client](https://github.com/mdashraful24/neumorphic-task-management-app-client) |

---

🚀 Organize your tasks efficiently with this modern task management tool! 📋✨
