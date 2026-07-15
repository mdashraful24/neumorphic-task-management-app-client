# Task Manager Application

<div align="center">
  <img height="500" src="https://drive.google.com/uc?export=view&id=1Ua34zsFmECERrHtWdBoG7xQ4AHGlW7gh" />
</div>

A premium, interactive, and visually stunning task management application designed with modern **Neumorphic (soft UI)** aesthetics.

## 🌍 Live Demo

You can view the live version of the **Task Management Application** at the following links:

* 🚀 **Live Deployment:** [ProTasker Live App](https://neumorphictaskmanager.web.app/)  
* 🔗 **Alternative Live Mirror:** [ProTasker Firebase App](https://neumorphictaskmanager.firebaseapp.com/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Dependencies](#project-dependencies)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Bonus Features](#bonus-features)
- [Acknowledgments](#acknowledgments)

---

## 🔍 Overview

The **Task Manager Application** is an all-in-one solution for managing daily tasks effectively. It allows users to add, edit, delete, and organize tasks using a smooth drag-and-drop feature. Tasks are categorized into three clear sections: **To-Do**, **In Progress**, and **Done**, making it easy to monitor progress and stay productive through a user-friendly interface inspired by neumorphic design.

Unlike standard dashboards, it boasts soft, extruded card layouts, inset forms, and smooth drop shadows that react naturally to user interactions. Drag-and-drop task movement is powered by `@hello-pangea/dnd`, while the application's data layer utilizes optimistic updates via **React Query (TanStack)** and **Axios** to sync task state instantly to a MongoDB database.

---

## ✨ Features

- **Authentication** – Secure login using **Firebase Authentication** (Google Sign-In).
- **Task Management** – Add, edit, delete, and reorder tasks with a drag-and-drop interface.
- **Task Categories** – Organize tasks into **To-Do**, **In Progress**, and **Done**.
- **Optimistic UI Updates** – Updates the UI instantly on drag-and-drop before verifying with the server for a lag-free experience.
- **Responsive Design** – Fully responsive UI optimized for desktop, tablet, and mobile devices.
- **Clean UI** – Minimalistic design with a maximum of four colors for a professional, distraction-free look.
- **Persistence** – Tasks are saved in the database and persist across sessions.

---

## 🛠️ Technology Stack

| Category           | Technologies Used                                                 |
| ------------------ | ----------------------------------------------------------------- |
| **Frontend**       | React 19, Vite.js, Tailwind CSS, DaisyUI                          |
| **Drag & Drop**    | @hello-pangea/dnd (drag-and-drop)                                 |
| **Database Sync**  | TanStack React Query v5, Axios                                    |
| **Authentication** | Firebase Authentication                                           |
| **Hosting**        | Firebase (Frontend), Vercel (Backend), MongoDB Atlas (Database)   |

---

## 📦 Project Dependencies

This project relies on the following core dependencies (from `package.json`):

| Dependency | Version | Category / Purpose |
| :--- | :--- | :--- |
| **react** | `^19.2.1` | UI Library Core |
| **react-dom** | `^19.2.1` | React DOM rendering engine |
| **react-router-dom** | `^7.1.1` | Client-side routing engine |
| **@tanstack/react-query** | `^5.66.9` | Server state sync and optimistic caching |
| **axios** | `^1.7.9` | Promise-based HTTP client for APIs |
| **socket.io-client** | `^4.8.1` | Real-time WebSocket communications |
| **@hello-pangea/dnd** | `^18.0.1` | Beautiful drag-and-drop task card board column controls |
| **react-dnd** | `^16.0.1` | Core drag-and-drop context utilities |
| **tailwindcss** | `^3.4.17` | Utility-first CSS styling framework |
| **daisyui** | `^4.12.23` | Tailwind CSS UI components framework |
| **lucide-react** | `^0.475.0` | Sleek modern vector icons |
| **react-icons** | `^5.4.0` | Global icon library provider |
| **@fortawesome/react-fontawesome** | `^0.2.2` | FontAwesome icons wrapper |
| **motion** | `^12.4.4` | Smooth transitions and layout animations |
| **gsap** | `^3.12.7` | Timeline micro-interaction animations |
| **aos** | `^2.3.4` | Viewport scroll-based card reveal transitions |
| **locomotive-scroll** | `^4.1.4` | Inertial smooth scrolling controller |
| **react-awesome-reveal** | `^4.3.1` | Keyframe-based scroll-in layout triggers |
| **@react-spring/web** | `^9.7.5` | Physics-based interactive motion animations |
| **react-hook-form** | `^7.54.2` | Lightweight form data state and validation |
| **sweetalert2** | `^11.15.10` | Interactive neumorphic-styled modal popup dialogues |
| **react-toastify** | `^11.0.2` | Non-intrusive status validation notifications toast |
| **react-datepicker** | `^8.1.0` | Task deadline calendar selector component |
| **react-modal** | `^3.16.3` | Accessible overlay panels and popup dialog fields |


---

## Project Structure

```bash
├── public/
│   └── screenshot.png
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
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Shared/
│   │   └── SignUp/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
```

---

## 🛠 Installation

### Prerequisites

- **Node.js** (>= 18)
- **Firebase Project** (for client authentication keys)

### Steps

1. **Clone the repository**

   ```sh
   git clone https://github.com/mdashraful24/neumorphic-task-management-app-client.git
   cd neumorphic-task-management-app-client
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Set up environment variables** (see the Configuration section below)

4. **Run the development server**

   ```sh
   npm run dev
   ```
   The frontend development server will start at `http://localhost:5173`.

---

## ⚙️ Configuration

Create a `.env.local` file in the root directory and configure the following keys as they are used inside `src/firebase/firebase.config.js` and component hooks:

```env
# Server Endpoint Configuration
VITE_API_URL=https://task-management-server-opal-xi.vercel.app

# Firebase SDK client credentials
VITE_apiKey=YOUR_FIREBASE_API_KEY
VITE_authDomain=YOUR_FIREBASE_AUTH_DOMAIN
VITE_projectId=YOUR_FIREBASE_PROJECT_ID
VITE_storageBucket=YOUR_FIREBASE_STORAGE_BUCKET
VITE_messagingSenderId=YOUR_FIREBASE_MESSAGING_SENDER_ID
VITE_appId=YOUR_FIREBASE_APP_ID
```

🚨 **Important:** Never commit or expose your `.env.local` file in public repositories. Use `.gitignore` to keep it secure.

---

## 🚀 Usage

1. **Sign In** – Use Google Sign-In to authenticate.
2. **Add Tasks** – Create tasks with a title, optional description, and a due date.
3. **Drag & Drop** – Move tasks between **To-Do**, **In Progress**, and **Done** columns.
4. **Edit & Delete** – Update or remove tasks as needed.
5. **Real-Time Updates** – Changes are saved instantly and persist across sessions.

---

## 📄 API Endpoints

The frontend client communicates with the server via the following endpoint structures:

| Method | Endpoint        | Description                          |
| ------ | --------------- | ------------------------------------ |
| POST   | `/tasks`        | Add a new task                       |
| GET    | `/tasks/:email` | Retrieve all tasks for the logged-in user |
| PATCH  | `/tasks/:id`    | Update a task (title, description, category, order, or due date) |
| DELETE | `/tasks/:id`    | Delete a task                        |
| POST   | `/activity-logs` | Save a new activity log entry        |
| GET    | `/activity-logs/:email` | Retrieve activity history for a user |

---

## 🎁 Bonus Features

- **Dark Mode** – Toggle between light and dark themes with full neumorphic shadow styles.
- **Task Due Dates** – Add due dates with color indicators (e.g., overdue tasks turn red).
- **Activity Log** – Track actions like "Task moved to Done" and fetch them dynamically from the database.

---

## Acknowledgments

- **Firebase** for providing secure authentication.
- **MongoDB** for real-time database synchronization.
- **React** and **Vite.js** for a fast and modern frontend.
- **Tailwind CSS** & **DaisyUI** for clean, responsive layout design.
- **hello-pangea/dnd** for the drag-and-drop functionality.

---

🚀 **Organize your tasks efficiently with this modern task management tool!** 📋✨
