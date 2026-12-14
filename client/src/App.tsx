import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { LiveAnnouncerProvider } from "./components/ui/LiveAnnouncer";
import { SkipLink } from "./components/ui/SkipLink";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { SandboxDrawer } from "./components/layout/SandboxDrawer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

import { LandingPage } from "./pages/LandingPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";

export const App: React.FC = () => {
  const [highContrast, setHighContrast] = useState(false);

  return (
    <BrowserRouter>
      <AuthProvider>
        <LiveAnnouncerProvider>
          <ErrorBoundary>
            <div
              className={`relative min-h-screen flex flex-col ${
                highContrast ? "high-contrast bg-black text-white" : "bg-[#F7F8FA] text-slate-900"
              }`}
            >
              {/* Subtle Ambient Mesh Orbs for Authentic Frosted Glass Refraction */}
              {!highContrast && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 overflow-hidden z-0"
                >
                  <div className="absolute -top-28 right-[-8%] w-[540px] h-[540px] rounded-full bg-blue-600/10 blur-[120px]" />
                  <div className="absolute top-[38%] -left-24 w-[440px] h-[440px] rounded-full bg-sky-400/15 blur-[120px]" />
                  <div className="absolute bottom-[-10%] right-[18%] w-[420px] h-[420px] rounded-full bg-indigo-500/10 blur-[130px]" />
                </div>
              )}

              {/* WCAG 2.4.1 Skip-to-content Link */}
              <SkipLink targetId="main-content" />

              {/* Frosted Glass Navigation Header */}
              <Navbar
                highContrast={highContrast}
                onToggleHighContrast={() => setHighContrast(!highContrast)}
              />

              {/* Main Application Landmark */}
              <main
                id="main-content"
                className="relative z-10 flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl w-full mx-auto"
              >
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/pay/:intentId" element={<CheckoutPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>

              {/* Accessible Footer */}
              <Footer />

              {/* Collapsible Developer Sandbox Tools */}
              <SandboxDrawer />
            </div>
          </ErrorBoundary>
        </LiveAnnouncerProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
