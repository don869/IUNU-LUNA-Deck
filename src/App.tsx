import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cronos from "./pages/Cronos";
import Pch from "./pages/Pch";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Cronos />} />
          <Route path="/cronos" element={<Cronos />} />
          <Route path="/Cronos" element={<Cronos />} />
          <Route path="/CRONOS" element={<Cronos />} />
          {/* ProefCentrum Hoogstraten — tomato deck */}
          <Route path="/pch" element={<Pch />} />
          <Route path="/PCH" element={<Pch />} />
          <Route path="/hoogstraten" element={<Pch />} />
          <Route path="/proefcentrum" element={<Pch />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
