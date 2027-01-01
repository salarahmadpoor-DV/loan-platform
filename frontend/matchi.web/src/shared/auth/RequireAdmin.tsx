import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

/**
 * Frontend navigation guard only. Every admin API must enforce authorization
 * independently on the backend.
 */
export function RequireAdmin() {
  const { user } = useAuth();
  const roles = user?.roles ?? [];
  const hasAdminAccess = roles.includes("SUPERADMIN") || roles.includes("ADMIN");

  return hasAdminAccess ? <Outlet /> : <Navigate to="/" replace />;
}
