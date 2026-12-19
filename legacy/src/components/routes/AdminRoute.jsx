import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const AdminRoute = ({ children }) => {
  const user = useAppSelector((state) => state.auth.user);
  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }
  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default AdminRoute;
