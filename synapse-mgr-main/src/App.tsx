import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SystemSidebar } from "@/components/SystemSidebar";
import { SystemHeader } from "@/components/SystemHeader";
import Dashboard from "./pages/Dashboard";
import FileExplorer from "./pages/FileExplorer";
import Applications from "./pages/Applications";
import UsbDevices from "./pages/UsbDevices";
import SystemInfo from "./pages/SystemInfo";
import PowerOptions from "./pages/PowerOptions";
import NetworkSettings from "./pages/settings/NetworkSettings";
import DisplaySettings from "./pages/settings/DisplaySettings";
import UserSettings from "./pages/settings/UserSettings";
import SecuritySettings from "./pages/settings/SecuritySettings";
import StorageSettings from "./pages/settings/StorageSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-background">
            <SystemSidebar />
            <div className="flex-1 flex flex-col">
              <SystemHeader />
              <main className="flex-1 overflow-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/files" element={<FileExplorer />} />
                  <Route path="/apps" element={<Applications />} />
                  <Route path="/usb" element={<UsbDevices />} />
                  <Route path="/system" element={<SystemInfo />} />
                  <Route path="/power" element={<PowerOptions />} />
                  <Route path="/settings/network" element={<NetworkSettings />} />
                  <Route path="/settings/display" element={<DisplaySettings />} />
                  <Route path="/settings/users" element={<UserSettings />} />
                  <Route path="/settings/security" element={<SecuritySettings />} />
                  <Route path="/settings/storage" element={<StorageSettings />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
