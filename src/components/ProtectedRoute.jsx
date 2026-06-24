import { Navigate } from "react-router-dom";

function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const userRole =
    localStorage.getItem(
      "userRole"
    );

  const employeeId =
    localStorage.getItem(
      "employeeId"
    );

  if (
    !userRole ||
    !employeeId
  ) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(
      userRole
    )
  ) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;