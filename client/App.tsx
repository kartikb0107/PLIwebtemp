import "./global.css";

import { createRoot } from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import RoboticChatbot from "@/components/RoboticChatbot";
import FloatingInquiry from "@/components/FloatingInquiry";
import { FloatingComponentsProvider } from "@/contexts/FloatingComponentsContext";
import { usePerformanceMonitor, preloadCriticalResources } from "@/hooks/usePerformanceMonitor";
import CriticalResourcePreloader from "@/components/CriticalResourcePreloader";
import { autoOptimize } from "@/utils/performanceOptimizer";

// Lazy load route components for better performance
const Index = lazy(() => import("./pages/Index"));
const News = lazy(() => import("./pages/News"));
const Investor = lazy(() => import("./pages/Investor"));
const Loading = lazy(() => import("./pages/Loading"));
const Services = lazy(() => import("./pages/Services"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  // Monitor performance in development
  usePerformanceMonitor();

  // Preload critical resources and optimize performance
  useEffect(() => {
    preloadCriticalResources();
    // Initialize performance optimizations to reduce blocking time
    autoOptimize();
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CriticalResourcePreloader />
      <Toaster />
      <FloatingComponentsProvider>
        <BrowserRouter>
          <Suspense fallback={
            <div className="min-h-screen bg-gradient-to-br from-brand-400 via-brand-500 to-cyber-500 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white text-lg font-medium">Loading...</p>
              </div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/news" element={<News />} />
              <Route path="/investor" element={<Investor />} />
              <Route path="/loading" element={<Loading />} />
              <Route path="/services" element={<Services />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>

          {/* Global Floating Components - Available on all pages */}
          <RoboticChatbot />
          <FloatingInquiry />
        </BrowserRouter>
      </FloatingComponentsProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
