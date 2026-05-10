# Project Gemini: Supabase Todo App

This project is a full-stack Todo application built with **React 19**, **Vite**, and **Supabase**. It features user authentication and real-time database updates for task management.

## Project Overview

- **Purpose:** A task management application allowing users to create, read, update, and delete tasks.
- **Tech Stack:**
  - **Frontend:** React (with Vite for HMR and build optimization).
  - **State Management:** [Zustand](https://github.com/pmndrs/zustand) for authentication state, utilizing middleware for persistence.
  - **Routing:** [React Router](https://reactrouter.com/) (v7) for managing navigation and private routes.
  - **Backend-as-a-Service:** [Supabase](https://supabase.com/) for authentication and PostgreSQL database.
  - **Real-time:** Utilizes Supabase Realtime (Postgres Changes) to sync task list updates across clients.

## Architecture

- **`src/store/`**: Contains `useAuthStore.js`, which manages user sessions using Zustand.
- **`src/routes/`**: Handles application routing, including `PrivateRoute.jsx` to protect the home page.
- **`src/pages/`**: Main application views (`HomePage`, `SignIn`, `SignUp`).
- **`src/components/`**: UI components. `TaskContainer` manages the list of tasks and real-time subscriptions, while `FormContainer` handles task creation.
- **`src/utils/`**: Configuration for the Supabase client and auth helpers.

## Building and Running

### Prerequisites
- Node.js and pnpm (or npm/yarn).
- A Supabase project with a `tasks` table (columns: `id`, `title`, `description`, `created_at`, etc.).

### Commands
- **Install dependencies:** `pnpm install`
- **Development mode:** `pnpm dev`
- **Build for production:** `pnpm build`
- **Linting:** `pnpm lint`
- **Preview build:** `pnpm preview`

### Environment Variables
The application requires the following variables in a `.env.local` file:
- `VITE_SUPABASE_URL`: Your Supabase project URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: Your Supabase anonymous/public API key.

## Development Conventions

- **Surgical Updates:** When modifying components, maintain existing patterns (e.g., using `useState` and `useEffect` for local state and side effects).
- **Styling:** The project uses a central `index.css`. Prefer adding class names to elements (e.g., `submit-btn`) and styling them in the CSS file.
- **Real-time Subscriptions:** Task management logic should account for the real-time channel in `TaskContainer.jsx`.
- **Auth Flow:** Ensure all authenticated pages are wrapped in `PrivateRoute`.


### Additional Coding Preferences

- Do not use semicolons in javascript/jsx files
- Keep components minimal
- Add HTML accessibilites for interactive elements nothing changing