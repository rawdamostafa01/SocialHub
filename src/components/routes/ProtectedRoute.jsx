import { Navigate } from "react-router";
import useAuth from "../../hooks/useAuth";

// Pages that need a logged-in user.
export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}
