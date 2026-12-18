import { Navigate } from "react-router";
import useAuth from "../../hooks/useAuth";

// Pages only for visitors (login / signup).
export default function GuestRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/" replace /> : children;
}
