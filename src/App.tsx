// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { lazy, Suspense, useEffect } from "react";
const LandingPage = lazy(() => import("./pages/LandingPage"));
const InvoiceGenerator = lazy(() => import("./pages/InvoiceGenerator"));
const Quotation = lazy(() => import("./pages/Quotation"));
const OnboardingDoc = lazy(() => import("./pages/OnboardingDoc"));
const OffboardingDoc = lazy(() => import("./pages/OffboardingDoc"));

function App() {
   
  useEffect(() => {
    const savedColor = localStorage.getItem("primaryColor");
    if (savedColor) {
      document.documentElement.style.setProperty(
        "--primary-color",
        savedColor
      );
    }
  }, []);
  
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="invoice" element={<InvoiceGenerator />} />
          <Route path="quotation" element={<Quotation />} />
          <Route path="onboarding" element={<OnboardingDoc />} />
          <Route path="offboarding" element={<OffboardingDoc />} />
        </Route>
      </Routes>
      </Suspense>
    </Router>
  );
}

export default App;