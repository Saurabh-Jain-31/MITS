# MITS College Portal - Project Documentation

## 📝 Overview
This project is a high-performance, modern web portal for **MITS College**, developed using the **Kiro** design philosophy. It serves as a comprehensive academic and administrative platform, featuring glassmorphic UI elements, fluid animations, and a responsive structure.

---

## 🚀 Technology Stack
The application is built using a modern frontend ecosystem to ensure a premium user experience and maintainability.

- **Frontend Core**: [React 19](https://react.dev/)
- **Build Tooling**: [Vite 8](https://vite.dev/)
- **State Management**: [React Context API](https://react.dev/reference/react/createContext)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Navigation**: [React Router 7](https://reactrouter.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with custom properties for a unified design system.

---

## 📂 Project Structure

### 1. **Pages (`src/pages/`)**
The application currently consists of 11 functional pages:
- **`HomePage.jsx`**: The main landing page featuring institutional highlights.
- **`AboutPage.jsx`**: Detailed history, vision, and mission of the institution.
- **`AcademicsPage.jsx`**: Overview of courses and academic policies.
- **`AdmissionsPage.jsx`**: Information for prospective students and application portals.
- **`DepartmentsPage.jsx`**: Directory of all academic departments.
- **`DepartmentDetailPage.jsx`**: Specialized view for individual departments.
- **`PlacementsPage.jsx`**: Career records, statistics, and top recruiters.
- **`StudentLifePage.jsx`**: Insights into campus culture, activities, and clubs.
- **`ResearchPage.jsx`**: Highlights of institutional research initiatives.
- **`NoticesPage.jsx`**: Real-time announcements and updates.
- **`ContactPage.jsx`**: Detailed contact details and location maps.

### 2. **Core Components (`src/components/`)**
- **Foundation**: `Navbar`, `Footer`, `PageHero`.
- **Interactive**: `ChatBot`, `CGPACalculator`, `CampusNavigator`, `FloatingActions`.
- **Informative**: `Announcements`, `Timeline`, `Resources`, `Departments`.
- **Visuals**: `Hero`, `About`, `Academics`, `Dashboard`.

### 3. **Data Management (`src/data/`)**
- **`mitsData.js`**: A centralized repository of institutionally-specific data (~19KB), allowing for easy management of names, descriptions, statistics, and recruiter logos without modifying component code.

### 4. **State & Logic (`src/context/`, `src/hooks/`)**
- **`AppContext.jsx`**: Manages global application state (e.g., authentication, interactive tool states).
- **Hooks**: Custom React hooks for specialized logic (e.g., scroll management, data fetching).

### 5. **Styling**
- **`index.css`**: Global design tokens (colors, typography, spacing).
- **`App.css`**: Application-wide layout styles.

---

## ✨ Features and Capabilities
- **Glassmorphic UI**: High-gloss, translucent interface components for a premium feel.
- **Fluid Transitions**: Seamless page transitions and interactive micro-animations.
- **Responsive Design**: Tailored for desktops, tablets, and smartphones.
- **Utility Tools**: Integrated CGPA calculator and interactive campus navigator.
- **Modern Performance**: Optimized build using Vite, ensuring low latency and fast load times.

---

## 🛠️ How to Run
To run this project locally, follow these steps:

1.  **Clone the Repository**: `git clone <repository-url>`
2.  **Navigate to Project**: `cd mits-portal`
3.  **Install Dependencies**: `npm install`
4.  **Start Development Server**: `npm run dev`
5.  **Build for Production**: `npm run build`

---
*Created by [Antigravity AI Assistant] on 2026-03-28*
