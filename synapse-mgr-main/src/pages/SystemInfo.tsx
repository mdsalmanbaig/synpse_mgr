import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Monitor, 
  Cpu, 
  MemoryStick, 
  HardDrive,
  CircuitBoard,
  Zap,
  Thermometer,
  Wifi,
  Bluetooth,
  Palette
} from "lucide-react";

interface SystemSpec {
  category: string;
  icon: any;
  specs: Array<{
    label: string;
    value: string;
    status?: "good" | "warning" | "error";
  }>;
}

const systemSpecs: SystemSpec[] = [
  {
    category: "Processor",
    icon: Cpu,
    specs: [
      { label: "Model", value: "Intel Core i7-12700K" },
      { label: "Cores", value: "12 (8P + 4E)" },
      { label: "Threads", value: "20" },
      { label: "Base Clock", value: "3.6 GHz" },
      { label: "Boost Clock", value: "5.0 GHz" },
      { label: "Cache", value: "25 MB" },
      { label: "Architecture", value: "Alder Lake" },
      { label: "Temperature", value: "62°C", status: "good" }
    ]
  },
  {
    category: "Memory",
    icon: MemoryStick,
    specs: [
      { label: "Total RAM", value: "32 GB" },
      { label: "Type", value: "DDR4-3200" },
      { label: "Modules", value: "4 x 8GB" },
      { label: "Used", value: "12.4 GB (39%)", status: "good" },
      { label: "Available", value: "19.6 GB" },
      { label: "Speed", value: "3200 MHz" },
      { label: "Manufacturer", value: "Corsair" }
    ]
  },
  {
    category: "Storage",
    icon: HardDrive,
    specs: [
      { label: "Primary Drive", value: "Samsung 980 PRO 1TB NVMe" },
      { label: "Capacity", value: "1 TB" },
      { label: "Used Space", value: "756 GB (76%)", status: "warning" },
      { label: "Free Space", value: "244 GB" },
      { label: "Health", value: "Excellent", status: "good" },
      { label: "Interface", value: "PCIe 4.0 x4" },
      { label: "Temperature", value: "45°C", status: "good" }
    ]
  },
  {
    category: "Graphics",
    icon: Palette,
    specs: [
      { label: "GPU", value: "NVIDIA GeForce RTX 4070" },
      { label: "VRAM", value: "12 GB GDDR6X" },
      { label: "Memory Clock", value: "2610 MHz" },
      { label: "Base Clock", value: "1920 MHz" },
      { label: "Driver Version", value: "546.17" },
      { label: "Temperature", value: "58°C", status: "good" },
      { label: "Power Usage", value: "185W / 220W", status: "good" }
    ]
  },
  {
    category: "Motherboard",
    icon: CircuitBoard,
    specs: [
      { label: "Model", value: "ASUS ROG STRIX Z690-E" },
      { label: "Chipset", value: "Intel Z690" },
      { label: "BIOS Version", value: "2801" },
      { label: "BIOS Date", value: "12/15/2023" },
      { label: "Form Factor", value: "ATX" },
      { label: "Socket", value: "LGA 1700" }
    ]
  },
  {
    category: "Network",
    icon: Wifi,
    specs: [
      { label: "Ethernet", value: "Intel I225-V 2.5Gb" },
      { label: "WiFi", value: "Intel AX210 WiFi 6E" },
      { label: "Bluetooth", value: "Bluetooth 5.3" },
      { label: "Connection", value: "Ethernet Connected", status: "good" },
      { label: "IP Address", value: "192.168.1.142" },
      { label: "Download Speed", value: "125.4 MB/s" },
      { label: "Upload Speed", value: "32.1 MB/s" }
    ]
  }
];

export default function SystemInfo() {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "good":
        return "text-success";
      case "warning":
        return "text-warning";
      case "error":
        return "text-destructive";
      default:
        return "text-foreground";
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case "good":
        return <Badge variant="default" className="text-xs">Good</Badge>;
      case "warning":
        return <Badge variant="secondary" className="text-xs">Warning</Badge>;
      case "error":
        return <Badge variant="destructive" className="text-xs">Error</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">System Information</h1>
        <p className="text-muted-foreground">Detailed hardware and system specifications</p>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Operating System</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">Windows 11 Pro</div>
            <p className="text-xs text-muted-foreground">Build 22631.2861</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Computer Name</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">DESKTOP-ABC123</div>
            <p className="text-xs text-muted-foreground">Workgroup: WORKGROUP</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">System Uptime</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">2d 14h 32m</div>
            <p className="text-xs text-muted-foreground">Since last restart</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-success">Excellent</div>
            <p className="text-xs text-muted-foreground">All systems normal</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed System Specifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {systemSpecs.map((spec, index) => {
          const Icon = spec.icon;
          
          return (
            <Card key={index} className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  {spec.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {spec.specs.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${getStatusColor(item.status)}`}>
                          {item.value}
                        </span>
                        {getStatusBadge(item.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* System Performance Summary */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-primary" />
            Performance Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>CPU Usage</span>
                <span>45%</span>
              </div>
              <Progress value={45} className="h-2 mb-1" />
              <p className="text-xs text-muted-foreground">8 cores active, 62°C</p>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Memory Usage</span>
                <span>39%</span>
              </div>
              <Progress value={39} className="h-2 mb-1" />
              <p className="text-xs text-muted-foreground">12.4 GB / 32 GB used</p>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Disk Usage</span>
                <span>76%</span>
              </div>
              <Progress value={76} className="h-2 mb-1" />
              <p className="text-xs text-muted-foreground">756 GB / 1 TB used</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Environment */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-primary" />
            System Environment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">62°C</div>
              <p className="text-sm text-muted-foreground">CPU Temperature</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">58°C</div>
              <p className="text-sm text-muted-foreground">GPU Temperature</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">45°C</div>
              <p className="text-sm text-muted-foreground">Storage Temperature</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">1425 RPM</div>
              <p className="text-sm text-muted-foreground">System Fan</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}