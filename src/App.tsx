import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Pacientes from "./pages/Pacientes";
import Citas from "./pages/Citas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/citas" element={<Citas />} />
            <Route path="/tratamientos" element={<div className="text-center py-12"><h2 className="text-2xl font-bold">Tratamientos</h2><p className="text-muted-foreground">Próximamente</p></div>} />
            <Route path="/reportes" element={<div className="text-center py-12"><h2 className="text-2xl font-bold">Reportes</h2><p className="text-muted-foreground">Próximamente</p></div>} />
            <Route path="/configuracion" element={<div className="text-center py-12"><h2 className="text-2xl font-bold">Configuración</h2><p className="text-muted-foreground">Próximamente</p></div>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
