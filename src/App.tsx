import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";

const CaseStudy = lazy(() => import("@/pages/CaseStudy"));

export function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-screen items-center justify-center bg-bg text-sm text-muted"
          >
            Carregando...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/case/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Index />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
