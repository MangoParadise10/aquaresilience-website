import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/site/Layout";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import ReefLedger from "./pages/ReefLedger.tsx";
import WhatWeDo from "./pages/WhatWeDo.tsx";
import Partnerships from "./pages/Partnerships.tsx";
import Insights from "./pages/Insights.tsx";
import Careers from "./pages/Careers.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/reefledger" element={<ReefLedger />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/why-dignoria" element={<Navigate to="/reefledger" replace />} />
            <Route path="/who-we-serve" element={<Navigate to="/partnerships" replace />} />
            <Route path="/our-approach" element={<Navigate to="/what-we-do" replace />} />
            <Route path="/solution" element={<Navigate to="/what-we-do" replace />} />
            <Route path="/join" element={<Navigate to="/careers" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
