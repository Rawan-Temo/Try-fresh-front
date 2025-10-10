import { Outlet } from "react-router";
import { Navigate } from "react-router";
import AuthHelper from "../utils/authHelper";
import { Toaster } from "react-hot-toast";

const ProtectedRout = () => {
  const isAuthenticated = new AuthHelper().isAuthenticated();
  if (isAuthenticated)
    return (
      <>
        <Toaster />
        <Outlet />
      </>
    );
  return <Navigate to="/login" replace />;
};

export default ProtectedRout;
