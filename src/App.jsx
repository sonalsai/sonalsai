import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./modules/Home/Home";

const ProjectPage = lazy(() => import("./modules/ProjectPage/ProjectPage"));

const App = () => (
  <Suspense fallback={null}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<Navigate to="/#about" replace />} />
      <Route path="/projects" element={<Navigate to="/#xlernz" replace />} />
      <Route path="/projects/:slug" element={<ProjectPage />} />
      <Route path="*" element={<ProjectPage />} />
    </Routes>
  </Suspense>
);

export default App;
