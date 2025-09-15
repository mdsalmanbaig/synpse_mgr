import { NavLink, useLocation } from "react-router-dom";
import { 
  Monitor, 
  FolderOpen, 
  Package, 
  Usb, 
  Settings, 
  BarChart3,
  Power,
  HardDrive,
  Wifi,
  Users,
  Shield
} from "lucide-react";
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
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const mainItems = [
  { title: "Dashboard", url: "/", icon: Monitor },
  { title: "File Explorer", url: "/files", icon: FolderOpen },
  { title: "Applications", url: "/apps", icon: Package },
  { title: "USB Devices", url: "/usb", icon: Usb },
  { title: "System Info", url: "/system", icon: BarChart3 },
];

const settingsItems = [
  { title: "Network", url: "/settings/network", icon: Wifi },
  { title: "Display", url: "/settings/display", icon: Monitor },
  { title: "Users", url: "/settings/users", icon: Users },
  { title: "Security", url: "/settings/security", icon: Shield },
  { title: "Storage", url: "/settings/storage", icon: HardDrive },
];

const powerItems = [
  { title: "Power Options", url: "/power", icon: Power },
];

export function SystemSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  };

  const getNavCls = (active: boolean) =>
    cn(
      "transition-all duration-200",
      active 
        ? "bg-primary text-primary-foreground shadow-hover" 
        : "hover:bg-secondary/80 text-foreground"
    );

  return (
    <Sidebar className={cn("border-r border-border", collapsed ? "w-16" : "w-72")}>
      <SidebarContent className="p-4">
        {/* Logo/Title */}
        <div className="mb-6 px-3">
          {!collapsed ? (
            <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              SystemManager
            </h1>
          ) : (
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Monitor className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      end={item.url === "/"}
                      className={getNavCls(isActive(item.url))}
                    >
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Settings */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Settings
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      className={getNavCls(isActive(item.url))}
                    >
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Power */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Power
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {powerItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      className={getNavCls(isActive(item.url))}
                    >
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}