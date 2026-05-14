# 🐶 Dog Breeds Explorer

A modern, responsive, and visually stunning front-end application built with **Vue 3** and **Vite** to manage dog breeds. This application interacts with a Spring Boot REST API and features a premium **glassmorphism** design using vanilla CSS.

## ✨ Features

-   **Full CRUD Operations**: Create, Read, Update, and Delete dog breeds.
-   **Dynamic Search**: Instant search by breed name, temperament, or description.
-   **Size Filtering**: Filter breeds by size category (Small, Medium, Large, Giant).
-   **Premium Aesthetics**: High-end glassmorphism design with vibrant gradients, blurred backgrounds, and smooth micro-animations.
-   **Responsive Layout**: Fully optimized for both desktop and mobile devices.
-   **SPA Experience**: Seamless interactions using a single-page approach with modal dialogs for forms.

## 🛠️ Tech Stack

-   **Framework**: [Vue 3](https://vuejs.org/) (Composition API)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **HTTP Client**: [Axios](https://axios-http.com/)
-   **Styling**: Vanilla CSS (Custom Design System)
-   **Icons/Typography**: Google Fonts (Inter)

## 🚀 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v16.x or higher)
-   The Dog Breeds REST API running locally on `http://localhost:8080`

### Installation

1.  Clone the repository or navigate to the project directory.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### API Proxy

The application is configured to proxy API requests from `/api` to `http://localhost:8080`. Ensure your backend service is running to allow successful communication.

## 📁 Project Structure

-   `src/components/`: Reusable Vue components (DogCard, DogList, DogFormModal).
-   `src/services/`: API integration services (Axios configuration).
-   `src/style.css`: Global design system and glassmorphic styles.
-   `App.vue`: Main application layout and state management.

## 📜 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
