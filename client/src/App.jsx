
// Import Routes and Route from React Router
import { Routes, Route } from "react-router-dom";

// Import the navigation bar component
import NavBar from "./components/NavBar.jsx";

// Import PrivateRoute to protect pages that require authentication
import PrivateRoute from "./components/PrivateRoute.jsx";

// Import all page components
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ThreadsPage from "./pages/ThreadsPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import NewThreadPage from "./pages/NewThreadPage.jsx";

// Main App component
export default function App() {
  return (
    <div className="wrap">

      {/* Application heading */}
      <h1>Threadbase</h1>

      {/* Navigation bar */}
      <NavBar />

      {/* Define all application routes */}
      <Routes>

        {/* PUBLIC ROUTES - Anyone can access these */}

        {/* Home page */}
        <Route path="/" element={<HomePage />} />

        {/* Login page */}
        <Route path="/login" element={<LoginPage />} />

        {/* Threads page */}
        <Route path="/threads" element={<ThreadsPage />} />


        {/* PRIVATE ROUTES - Only logged-in users can access these */}

        {/* Dashboard page */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* Profile page */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />

        {/* Create new thread page */}
        <Route
          path="/threads/new"
          element={
            <PrivateRoute>
              <NewThreadPage />
            </PrivateRoute>
          }
        />

      </Routes>
    </div>
  );
}
