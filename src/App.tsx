import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./widgets";
import Loader from "./shared/Loader";

const HomePage = lazy(() => import("./pages/HomePage"));
const LaboratoryPage = lazy(() => import("./pages/LaboratoryPage"));
const ScenePage = lazy(() => import("./pages/ScenePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const App = () => {
  return (
    <>
      <Suspense
        fallback={
          <div className="loaderWrapper">
            <Loader />
          </div>
        }
      >
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lab" element={<LaboratoryPage />} />
            <Route path="/lab/:weaponId" element={<ScenePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </Suspense>
    </>
  );
};

export default App;
