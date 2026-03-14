# Event Manager Frontend

A modern event management application built with Vue 3, Vite, Vue Router, Pinia, Axios, and Tailwind CSS. This frontend application provides users with the ability to create, manage, and interact with events through an intuitive web interface.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Technology Stack](#technology-stack)
- [Features](#features)

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v18.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v9.0.0 or higher) - comes with Node.js, or use a package manager

You can verify your versions by running:

```bash
node --version
npm --version
```

## Installation

### Step 1: Clone or Download the Repository

```bash
git clone <repository-url>
cd event-manager-frontend
```

Or, if you have a zip file, extract it and navigate to the project directory.

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install all dependencies listed in `package.json`, including:
- Vue 3
- Vue Router
- Pinia (state management)
- Axios (HTTP client)
- Vite (build tool)
- Tailwind CSS (styling)
- TypeScript

### Step 3: Environment Configuration (Optional)

If your project requires environment variables, create a `.env` file in the root directory:

```bash
# Example .env file
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_NAME=Event Manager
```

Environment variables must be prefixed with `VITE_` to be accessible in the Vue app.

## Development

### Start the Development Server

Run the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173` in your browser.

**Note:** The dev server supports hot reload, so changes to your code will automatically refresh the browser.

### TypeScript Type Checking

To check for TypeScript errors without building:

```bash
npm run type-check
```

This ensures your code is type-safe before deployment.

## Building for Production

### Create a Production Build

Generate an optimized production build:

```bash
npm run build
```

This will create a `dist/` directory containing the compiled and minified code ready for deployment.

### Preview Production Build

To preview the production build locally before deploying:

```bash
npm run preview
```

The preview server will serve the built files at `http://localhost:4173`.

## Project Structure

```
src/
├── pages/              # Route pages (components rendered by Vue Router)
│   ├── LoginPage.vue
│   ├── EventsPage.vue
│   ├── CreateEventPage.vue
│   ├── EditEventPage.vue
│   ├── PasswordResetRequestPage.vue
│   ├── ResetPasswordPage.vue
│   └── HelpDeskPage.vue
├── components/         # Reusable Vue components
│   └── ConfirmationModal.vue
├── layouts/            # Layout components
│   ├── MainLayout.vue
│   └── AuthLayout.vue
├── router/             # Vue Router configuration
│   └── index.ts
├── stores/             # Pinia state management stores
│   ├── auth.ts         # Authentication state
│   ├── events.ts       # Events state
│   └── index.ts
├── services/           # Domain-specific business logic
│   ├── authService.ts
│   ├── chatService.ts
│   └── eventService.ts
├── api/                # HTTP API client
│   └── httpClient.ts   # Axios configuration and base setup
├── utils/              # Utility helper functions
│   └── index.ts
├── assets/             # Static assets
│   └── tailwind.css    # Tailwind CSS entry point
├── App.vue             # Root Vue component
├── env.d.ts            # TypeScript environment variable types
└── main.ts             # Application entry point
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR at `http://localhost:5173` |
| `npm run build` | Create optimized production build in `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run type-check` | Check for TypeScript errors without building |

## Technology Stack

### Frontend Framework & Build
- **Vue 3** - Progressive JavaScript framework for UI
- **Vite** - Next-generation frontend build tool with fast HMR
- **TypeScript** - Typed superset of JavaScript for type safety

### Routing & State Management
- **Vue Router 4** - Official router for Vue.js
- **Pinia** - Intuitive, type-safe state management

### HTTP & Utilities
- **Axios** - Promise-based HTTP client for API communication

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformation tool
- **Autoprefixer** - Automatically adds vendor prefixes

### Development Tools
- **vue-tsc** - TypeScript type checker for Vue files

## Features

- **Event Management** - Create, edit, and manage events
- **User Authentication** - Login, password reset, and session management
- **Responsive Design** - Mobile-friendly UI built with Tailwind CSS
- **Type Safety** - Full TypeScript support
- **State Management** - Centralized state with Pinia stores
- **API Integration** - Axios-based HTTP client for backend communication
- **Modular Architecture** - Well-organized code structure for scalability

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the actual URL.

### Dependencies Installation Issues

Clear the npm cache and reinstall dependencies:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

Ensure your IDE is properly configured with TypeScript support. Run `npm run type-check` to identify type issues.

## Contributing

When contributing to this project:
1. Follow the existing code style and project structure
2. Use TypeScript for type safety
3. Test your changes with `npm run type-check`
4. Build the project with `npm run build` before submitting

