import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap a page with this to block people who are not allowed to see it.
// <ProtectedRoute adminOnly> -> only admins; without adminOnly -> any signed-in user.
function ProtectedRoute({ adminOnly = false, children }) {
  const { isSignedIn, isAdmin } = useAuth();
  const location = useLocation();

  if (!isSignedIn) return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  if (adminOnly && !isAdmin) {
    return (
      <section className="page">
        <h1>Access denied</h1>
        <p className="page-intro">This page is only available to the admin.</p>
      </section>
    );
  }
  return children;
}

export default ProtectedRoute;
