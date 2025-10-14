import { Navigate, Outlet } from "react-router";
import AuthHelper from "../utils/authHelper";
import { Toaster } from "react-hot-toast";
import DashboardSideBar from "../pages/dashboard/components/DashboardSideBar";
import DashBoardNav from "../pages/dashboard/components/DashBoardNav";

const ProtectedRout = () => {
  const isAuthenticated = new AuthHelper().isAuthenticated();
  if (isAuthenticated)
    return (
      <>
        <Toaster />
        <div className="dashboard-container">
          <DashBoardNav />
          <DashboardSideBar />
          <div style={{ width: "100%" }}>
            <Outlet />
          </div>
        </div>
      </>
    );
  return <Navigate to="/login" replace />;
};

export default ProtectedRout;
