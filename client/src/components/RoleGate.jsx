
// Import useAuth to access the logged-in user's details
import { useAuth } from "../auth/AuthContext.jsx";

// RoleGate controls which users can see specific UI sections
export default function RoleGate({ requiredRole, children }) {

  // Get the currently logged-in user
  const { user } = useAuth();

  // Check whether the user's role matches the required role
  if (user?.role !== requiredRole) {

    // If the role does not match, hide the section
    // Return null instead of redirecting the user
    return null;
  }

  // If the role matches, render the protected content
  return children;
}
