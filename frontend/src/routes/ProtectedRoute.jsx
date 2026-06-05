import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isAuth = JSON.parse(localStorage.getItem("auth"));

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;