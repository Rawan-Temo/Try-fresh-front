import { lazy } from "react";
import PageFallback from "../../../../components/PageFallback";
const TypeTable = lazy(() => import("./Type"));
export const typeRouter = [
  {
    path: "types",
    element: (
      <PageFallback>
        <TypeTable />
      </PageFallback>
    ),
  },
];
