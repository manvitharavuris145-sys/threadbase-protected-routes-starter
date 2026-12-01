
// Import Navigate to redirect users to another route
// Import useLocation to remember the page the user wanted to visit
import { Navigate, useLocation } from "react-router-dom";

// Import useAuth to access the current user's authentication details
import { useAuth } from "../auth/AuthContext.jsx";

// PrivateRoute protects pages that require authentication
export default function PrivateRoute({ children }) {

  // Get the currently logged-in user from AuthContext
  const { user } = useAuth();

  // Get the current URL/location
  const location = useLocation();

  // Check whether the user is NOT logged in
  if (!user) {

    // Redirect the user to the login page
    // replace prevents the user from returning to the protected page
    // state stores the original location for redirecting after login
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // If the user is logged in, render the protected page
  return children;
}
