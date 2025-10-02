import { lazy } from "react";
import PageFallback from "./../../components/PageFallback";
const Home = lazy(() => import("./Home"));
const homeRouter = [
  {
    path: "/",
    element: (
      <PageFallback>
        <Home />
      </PageFallback>
    ),
  },
];

export default homeRouter;
