import { lazy } from "react";
import PageFallback from "../../../../components/PageFallback";
const Test = lazy(() => import("./Test"));
export const testRouter = [
  {
    path: "",
    element: (
      <PageFallback>
        <Test />
      </PageFallback>
    ),
  },
  {
    path: "items",
    element: (
      <PageFallback>
        <Test />
      </PageFallback>
    ),
  },
];
