import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "@/lib/data";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Procurement from "./pages/Procurement";
import Library from "./pages/Library";
import LibraryDetail from "./pages/LibraryDetail";
import LibraryEdit from "./pages/LibraryEdit";
import Works from "./pages/Works";
import Client from "./pages/Client";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Integrations from "./pages/Integrations";
import MoodboardsRenders from "./pages/MoodboardsRenders";
import Memorias from "./pages/Memorias";
import ReviewDrawings from "./pages/ReviewDrawings";
import Suppliers from "./pages/Suppliers";
import Tracking from "./pages/Tracking";
import Budgeting from "./pages/Budgeting";
import Gantt from "./pages/Gantt";
import DiarioObra from "./pages/DiarioObra";
import Snagging from "./pages/Snagging";
import VRAR from "./pages/VRAR";
import Concierge from "./pages/Concierge";
import Communications from "./pages/Communications";
import Relatorios from "./pages/Relatorios";
import Predictive from "./pages/Predictive";
import Meetings from "./pages/Meetings";
import Tasks from "./pages/Tasks";
import AsanaSync from "./pages/AsanaSync";
import Agents_ADT from "./pages/Agents_ADT";
import Agents_Procurement from "./pages/Agents_Procurement";
import Agents_Obra from "./pages/Agents_Obra";
import Agents_Cliente from "./pages/Agents_Cliente";
import Agents_Integrador from "./pages/Agents_Integrador";
import Agents_Criativo from "./pages/Agents_Criativo";
import Hub from "./pages/Hub";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/hub" element={<Hub />} />
            {/* Criativo & Técnico */}
            <Route path="/library" element={<Library />} />
            <Route path="/library/new" element={<LibraryEdit />} />
            <Route path="/library/:id" element={<LibraryDetail />} />
            <Route path="/library/:id/edit" element={<LibraryEdit />} />
            <Route path="/moodboards" element={<MoodboardsRenders />} />
            <Route path="/memorias" element={<Memorias />} />
            <Route path="/review" element={<ReviewDrawings />} />
            {/* Procurement */}
            <Route path="/procurement" element={<Procurement />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/budgeting" element={<Budgeting />} />
            {/* Obra */}
            <Route path="/works" element={<Works />} />
            <Route path="/gantt" element={<Gantt />} />
            <Route path="/diario" element={<DiarioObra />} />
            <Route path="/snagging" element={<Snagging />} />
            {/* Cliente */}
            <Route path="/client" element={<Client />} />
            <Route path="/vr-ar" element={<VRAR />} />
            <Route path="/concierge" element={<Concierge />} />
            <Route path="/communications" element={<Communications />} />
            {/* Reporting & IA */}
            <Route path="/reports" element={<Reports />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/predictive" element={<Predictive />} />
            <Route path="/meetings" element={<Meetings />} />
            {/* Projectos & Tarefas */}
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/asana" element={<AsanaSync />} />
            {/* Admin */}
            <Route path="/integrations" element={<Integrations />} />
            {/* Agentes */}
            <Route path="/agents/adt" element={<Agents_ADT />} />
            <Route
              path="/agents/procurement"
              element={<Agents_Procurement />}
            />
            <Route path="/agents/obra" element={<Agents_Obra />} />
            <Route path="/agents/cliente" element={<Agents_Cliente />} />
            <Route path="/agents/integrador" element={<Agents_Integrador />} />
            <Route path="/agents/criativo" element={<Agents_Criativo />} />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
