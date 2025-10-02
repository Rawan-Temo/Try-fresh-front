import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../context/AuthContext";
import loginRouter from "../pages/login/router";
import homeRouter from "../pages/main/router";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <AuthProvider>
            <Toaster position="top-center" />
            <Outlet />
          </AuthProvider>
        </>
      ),
      children: [...loginRouter, ...homeRouter],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
