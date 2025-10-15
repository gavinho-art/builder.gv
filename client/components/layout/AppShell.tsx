import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  BookOpenCheck,
  Boxes,
  Building2,
  CheckSquare,
  Home,
  Settings,
  Users,
  Search,
  ImageIcon,
  FileText,
  ScanSearch,
  Truck,
  LineChart,
  CalendarRange,
  ClipboardList,
  Headphones,
  Send,
  Bot,
  Link2,
} from "lucide-react";
import { PropsWithChildren, useCallback } from "react";

function NavItem({
  to,
  icon: Icon,
  label,
}: {
  to: string;
  icon: any;
  label: string;
}) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={label}>
        <Link to={to} className="flex items-center gap-2">
          <Icon className="size-4" />
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export default function AppShell({ children }: PropsWithChildren) {
  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.toggle("dark");
  }, []);

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2 px-2 py-1.5">
            <div className="size-8 rounded-md bg-primary/10 flex items-center justify-center">
              <Building2 className="size-4 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide">Gavinho</div>
              <div className="text-xs text-muted-foreground">
                Design & Build OS
              </div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Principal</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/" icon={Home} label="Visão Geral" />
                <NavItem to="/hub" icon={Bot} label="Intelligence Hub" />
                <NavItem
                  to="/library"
                  icon={BookOpenCheck}
                  label="Biblioteca FF&E"
                />
                <NavItem
                  to="/moodboards"
                  icon={ImageIcon}
                  label="Moodboards & Renders"
                />
                <NavItem to="/memorias" icon={FileText} label="Memórias" />
                <NavItem
                  to="/review"
                  icon={ScanSearch}
                  label="Revisão de Desenhos"
                />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Procurement & Orçamentação</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/procurement" icon={Boxes} label="Procurement" />
                <NavItem to="/suppliers" icon={Truck} label="Fornecedores" />
                <NavItem to="/tracking" icon={Link2} label="Tracking" />
                <NavItem
                  to="/budgeting"
                  icon={LineChart}
                  label="Orçamentação"
                />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Obra</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/works" icon={CheckSquare} label="Resumo Obra" />
                <NavItem to="/gantt" icon={CalendarRange} label="Gantt" />
                <NavItem to="/diario" icon={ClipboardList} label="Diário" />
                <NavItem to="/snagging" icon={ClipboardList} label="Snagging" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Cliente</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/client" icon={Users} label="Portal" />
                <NavItem to="/vr-ar" icon={Headphones} label="VR/AR" />
                <NavItem to="/concierge" icon={Bot} label="Concierge" />
                <NavItem
                  to="/communications"
                  icon={Send}
                  label="Comunicações"
                />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Reporting & IA</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/reports" icon={BarChart3} label="Dashboards" />
                <NavItem to="/relatorios" icon={FileText} label="Relatórios" />
                <NavItem to="/predictive" icon={LineChart} label="Preditivo" />
                <NavItem to="/meetings" icon={ClipboardList} label="Atas" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Projectos & Tarefas</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/tasks" icon={ClipboardList} label="Tarefas" />
                <NavItem to="/asana" icon={Link2} label="Asana" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Agentes de IA</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/agents/adt" icon={Bot} label="ADT" />
                <NavItem
                  to="/agents/procurement"
                  icon={Bot}
                  label="Procurement"
                />
                <NavItem to="/agents/obra" icon={Bot} label="Obra" />
                <NavItem to="/agents/cliente" icon={Bot} label="Cliente" />
                <NavItem
                  to="/agents/integrador"
                  icon={Bot}
                  label="Integrador"
                />
                <NavItem
                  to="/agents/criativo"
                  icon={Bot}
                  label="Criativo & Editorial"
                />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <NavItem to="/settings" icon={Settings} label="Configurações" />
                <NavItem to="/integrations" icon={Link2} label="Integrações" />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="px-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Gavinho
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mx-2 h-6" />
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2 top-2.5 size-4 text-muted-foreground" />
            <Input className="pl-8" placeholder="Pesquisar…" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" onClick={toggleTheme} className="text-sm">
              Tema
            </Button>
            <div className="size-8 rounded-full bg-primary/10" />
          </div>
        </header>
        <Separator />
        <main className={cn("p-6")}>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
