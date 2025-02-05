import { createBrowserRouter } from "react-router-dom";
import App from "../Pages/App/App";
import Error from "../Pages/Error/Error";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "*",
    element: <Error />,
  },
]);

export default routers;
