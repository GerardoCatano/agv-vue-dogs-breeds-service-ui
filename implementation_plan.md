# Dog Breeds UI Implementation Plan

This plan outlines the creation of a Vue + Vite front-end web application to manage dog breeds, interacting with the Spring Boot REST API at `http://localhost:8080/api/v1/breeds`. The application will feature a modern, dynamic, glassmorphic design with a responsive layout.

## User Review Required

> [!IMPORTANT]
> The design will use pure Vanilla CSS (no Tailwind) to achieve a modern "glassmorphism" aesthetic with a dark mode by default, adhering to your visual excellence guidelines.

## Open Questions

> [!TIP]
> 1. Should the API requests point to `http://localhost:8080` or do you have a specific base URL configured in your Spring Boot application (like a proxy path)?
> 2. Would you prefer a Single Page Application (SPA) where creating and editing happens in a modal, or would you prefer separate routes using `vue-router`? I propose using a single-page modal approach for a more fluid and "app-like" experience.

## Proposed Changes

---

### Bootstrapping

We will initialize the project using Vite and Vue.

#### [NEW] `package.json`
- Generated using `npx -y create-vite@latest ./ --template vue`
- Add `axios` for API communication.

---

### Core Assets & Styling

Implement a design system and foundational styles.

#### [NEW] `src/assets/main.css`
- Global CSS reset and variables for our glassmorphism theme (vibrant gradients, blurred backgrounds, modern typography using Google Fonts like Inter).

---

### API Integration

#### [NEW] `src/services/api.js`
- Axios instance configured with the base URL (`http://localhost:8080/api/v1`).
- Methods for CRUD operations:
  - `getAllBreeds()`
  - `searchBreeds(keyword)`
  - `createBreed(data)`
  - `updateBreed(id, data)`
  - `deleteBreed(id)`

---

### Vue Components

#### [MODIFY] `src/App.vue`
- Main layout including a header, search/filter bar, and the main content area.

#### [NEW] `src/components/DogList.vue`
- A responsive grid layout mapping over the breed data.

#### [NEW] `src/components/DogCard.vue`
- A beautifully styled, interactive glass card displaying individual breed details (name, origin, size, temperament).
- Includes hover micro-animations and Edit/Delete buttons.

#### [NEW] `src/components/DogFormModal.vue`
- A modal dialog with a form to create a new dog breed or edit an existing one. Includes validation for required fields (name, origin, etc.).

## Verification Plan

### Automated Tests
- Build process verification (`npm run build`).
- Verify no linting/TypeScript errors.

### Manual Verification
- Start the UI using `npm run dev`.
- Ensure CORS is handled (if the Spring Boot app doesn't have CORS enabled, we might need a Vite proxy).
- Manually test the complete CRUD flow in the browser: Create a breed, view it in the list, edit its details, and delete it.
- Verify the search and filter functionalities.
- Ensure the layout is responsive and visually stunning on both desktop and smaller screens.
