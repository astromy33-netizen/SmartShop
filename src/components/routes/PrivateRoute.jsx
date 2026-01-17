import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

const PrivateRoute = ({ children }) => {
  const token = useAppSelector((state) => state.auth.token);
  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }
  return children;
};

export default PrivateRoute;
