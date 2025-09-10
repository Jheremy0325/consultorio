import { NavLink, useLocation } from "react-router-dom"
import { 
  Activity, 
  Users, 
  Calendar, 
  FileText, 
  BarChart3, 
  Settings,
  Stethoscope
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

const menuItems = [
  { 
    title: "Dashboard", 
    url: "/", 
    icon: Activity,
    description: "Vista general"
  },
  { 
    title: "Pacientes", 
    url: "/pacientes", 
    icon: Users,
    description: "Gestión de pacientes"
  },
  { 
    title: "Citas", 
    url: "/citas", 
    icon: Calendar,
    description: "Agenda y citas"
  },
  { 
    title: "Tratamientos", 
    url: "/tratamientos", 
    icon: Stethoscope,
    description: "Historial médico"
  },
  { 
    title: "Reportes", 
    url: "/reportes", 
    icon: BarChart3,
    description: "Estadísticas"
  },
  { 
    title: "Configuración", 
    url: "/configuracion", 
    icon: Settings,
    description: "Ajustes del sistema"
  }
]

export function AppSidebar() {
  const { open } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/'
    return currentPath.startsWith(path)
  }

  const getNavClass = (path: string) => {
    const active = isActive(path)
    return active 
      ? "bg-primary text-primary-foreground shadow-medical" 
      : "hover:bg-secondary/80 text-foreground"
  }

  return (
    <Sidebar 
      className={`${!open ? "w-16" : "w-64"} bg-card border-r border-border shadow-card transition-all duration-300`}
    >
      <SidebarContent className="p-4">
        {/* Logo Section */}
        <div className="mb-8 px-2">
          {open ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-foreground">DentalCare</h2>
                <p className="text-xs text-muted-foreground">Sistema Profesional</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className={!open ? "sr-only" : ""}>
            Menú Principal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    className={`${getNavClass(item.url)} rounded-lg transition-all duration-200 hover:scale-[1.02]`}
                  >
                    <NavLink to={item.url} className="flex items-center gap-3 px-3 py-2.5">
                      <item.icon className="h-5 w-5" />
                      {open && (
                        <div className="flex-1">
                          <span className="font-medium">{item.title}</span>
                          <p className="text-xs opacity-75">{item.description}</p>
                        </div>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}