import { lazy } from "react";
import PageFallback from "../../../../components/PageFallback";
const Test = lazy(() => import("./Test"));
export const testRouter = [
  {
    path: "/dashboard",
    element: (
      <PageFallback>
        <Test />
      </PageFallback>
    ),
  },
];
