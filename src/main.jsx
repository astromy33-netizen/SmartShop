import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Shop from "./shop/Shop";
import ErrorBoundary from "./components/ErrorBoundary";

// The original book store loads its own MockAPI configuration and Redux store.
const LegacyApp = lazy(() => import("./app/App"));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route index element={<Shop />} />
            <Route path="*" element={<LegacyApp />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
