import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/main.scss";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Published pages already contain their HTML (see scripts/prerender.jsx). The dev server's do not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
