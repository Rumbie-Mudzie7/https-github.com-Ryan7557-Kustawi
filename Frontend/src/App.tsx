import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy } from "react";
import Layout from "./components/Layout";
import PageSkeleton from "./components/PageSkeleton";
import IndexSkeleton from "./components/skeletons/IndexSkeleton";
import AboutSkeleton from "./components/skeletons/AboutSkeleton";
import ProgramsSkeleton from "./components/skeletons/ProgramsSkeleton";
import AdmissionsSkeleton from "./components/skeletons/AdmissionsSkeleton";
import ShopSkeleton from "./components/skeletons/ShopSkeleton";
import ResourcesSkeleton from "./components/skeletons/ResourcesSkeleton";
import ContactSkeleton from "./components/skeletons/ContactSkeleton";
import NewsSkeleton from "./components/skeletons/NewsSkeleton";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";

// Lazy loading pages for a smooth experience with skeletons
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Programs = lazy(() => import("./pages/Programs"));
const Admissions = lazy(() => import("./pages/Admissions"));
const Shop = lazy(() => import("./pages/Shop"));
const Resources = lazy(() => import("./pages/Resources"));
const Contact = lazy(() => import("./pages/Contact"));
const News = lazy(() => import("./pages/News"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Suspense fallback={<IndexSkeleton />}><PageTransition><Index /></PageTransition></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<AboutSkeleton />}><PageTransition><About /></PageTransition></Suspense>} />
        <Route path="/programs" element={<Suspense fallback={<ProgramsSkeleton />}><PageTransition><Programs /></PageTransition></Suspense>} />
        <Route path="/admissions" element={<Suspense fallback={<AdmissionsSkeleton />}><PageTransition><Admissions /></PageTransition></Suspense>} />
        <Route path="/shop" element={<Suspense fallback={<ShopSkeleton />}><PageTransition><Shop /></PageTransition></Suspense>} />
        <Route path="/resources" element={<Suspense fallback={<ResourcesSkeleton />}><PageTransition><Resources /></PageTransition></Suspense>} />
        <Route path="/contact" element={<Suspense fallback={<ContactSkeleton />}><PageTransition><Contact /></PageTransition></Suspense>} />
        <Route path="/news" element={<Suspense fallback={<NewsSkeleton />}><PageTransition><News /></PageTransition></Suspense>} />
        <Route path="*" element={<Suspense fallback={<PageSkeleton />}><PageTransition><NotFound /></PageTransition></Suspense>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          {/* Top-level suspense could still be here, but individual routes handle it now */}
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
