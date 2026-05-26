import { createBrowserRouter } from "react-router-dom";

import Layout from "./Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx"
import MiniProjects from "./pages/miniProjects.jsx";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: < About/> },
        { path: "mini", element: < MiniProjects/> },
    ],
  },
]);

export default Router;