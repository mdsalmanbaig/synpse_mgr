import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Wifi, WifiOff, Battery, BatteryLow } from "lucide-react";

export function SystemHeader() {
  // Mock system status data
  const systemStatus = {
    isOnline: true,
    batteryLevel: 85,
    systemLoad: "Normal",
    uptime: "2d 14h 32m"
  };

  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-foreground hover:bg-secondary" />
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm text-muted-foreground">System Active</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Network Status */}
        <div className="flex items-center gap-2">
          {systemStatus.isOnline ? (
            <Wifi className="w-4 h-4 text-success" />
          ) : (
            <WifiOff className="w-4 h-4 text-destructive" />
          )}
          <span className="text-sm text-muted-foreground">
            {systemStatus.isOnline ? "Online" : "Offline"}
          </span>
        </div>

        {/* Battery Status */}
        <div className="flex items-center gap-2">
          {systemStatus.batteryLevel > 20 ? (
            <Battery className="w-4 h-4 text-success" />
          ) : (
            <BatteryLow className="w-4 h-4 text-warning" />
          )}
          <span className="text-sm text-muted-foreground">
            {systemStatus.batteryLevel}%
          </span>
        </div>

        {/* System Load */}
        <Badge variant={systemStatus.systemLoad === "Normal" ? "secondary" : "destructive"}>
          {systemStatus.systemLoad}
        </Badge>

        {/* Uptime */}
        <div className="text-sm text-muted-foreground">
          Uptime: {systemStatus.uptime}
        </div>
      </div>
    </header>
  );
}