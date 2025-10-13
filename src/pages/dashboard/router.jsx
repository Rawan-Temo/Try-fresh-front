import { itemRouter } from "./pages/items/router";
import { typeRouter } from "./pages/type/router";

export const dashboardRouter = [
  //...routs
  // split your routs here
  ...itemRouter,
  ...typeRouter,
];
