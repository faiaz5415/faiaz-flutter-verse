import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
const VoyageAI = lazy(() => import("./pages/VoyageAI"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return <BrowserRouter>
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/voyage-ai" element={<VoyageAI />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>;
}
