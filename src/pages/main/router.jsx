import { Children, lazy } from "react";
import PageFallback from "../../components/PageFallback";
import Categories from "./Categories";
import Navbar from "../../components/navbar/Navbar";

const Home = lazy(() => import("./Home"));

const homeRouter = [
  {
    path: "",
    element: <Navbar />,
    children: [
      {
        path: "",
        element: (
          <PageFallback>
            <Home />
          </PageFallback>
        ),
      },
      {
        path: "/category/:id",
        element: (
          <PageFallback>
            <Categories />
          </PageFallback>
        ),
      },
    ],
  },
];

export default homeRouter;
