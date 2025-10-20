import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import { router } from "./Routes/Router.jsx";
import Authprovidar from "./providar/Authprovidar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Authprovidar>
      <RouterProvider router={router} />
    </Authprovidar>
  </StrictMode>
);
