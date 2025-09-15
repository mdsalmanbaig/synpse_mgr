import { SystemCard } from "@/components/SystemCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  Activity,
  Thermometer,
  Network,
  Users,
  Zap
} from "lucide-react";

export default function Dashboard() {
  // Mock system data
  const systemMetrics = {
    cpu: { usage: 45, temp: 62, cores: 8 },
    memory: { used: 12.4, total: 32, percentage: 39 },
    disk: { used: 756, total: 1000, percentage: 76 },
    network: { download: 125.4, upload: 32.1 },
    processes: 247,
    uptime: "2d 14h 32m"
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">System Dashboard</h1>
        <p className="text-muted-foreground">Monitor your system's performance and status</p>
      </div>

      {/* System Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SystemCard
          title="CPU Usage"
          value={`${systemMetrics.cpu.usage}%`}
          description={`${systemMetrics.cpu.cores} cores active`}
          icon={Cpu}
          variant={systemMetrics.cpu.usage > 80 ? "warning" : "default"}
        />
        
        <SystemCard
          title="Memory"
          value={`${systemMetrics.memory.used}GB`}
          description={`${systemMetrics.memory.percentage}% of ${systemMetrics.memory.total}GB`}
          icon={MemoryStick}
          variant={systemMetrics.memory.percentage > 85 ? "warning" : "default"}
        />
        
        <SystemCard
          title="Disk Usage"
          value={`${systemMetrics.disk.used}GB`}
          description={`${systemMetrics.disk.percentage}% of ${systemMetrics.disk.total}GB`}
          icon={HardDrive}
          variant={systemMetrics.disk.percentage > 90 ? "danger" : "default"}
        />
        
        <SystemCard
          title="Temperature"
          value={`${systemMetrics.cpu.temp}°C`}
          description="CPU temperature"
          icon={Thermometer}
          variant={systemMetrics.cpu.temp > 75 ? "warning" : "success"}
        />
      </div>

      {/* Detailed Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU Performance */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              CPU Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Usage</span>
                <span>{systemMetrics.cpu.usage}%</span>
              </div>
              <Progress value={systemMetrics.cpu.usage} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Temperature</span>
                <span>{systemMetrics.cpu.temp}°C</span>
              </div>
              <Progress value={(systemMetrics.cpu.temp / 100) * 100} className="h-2" />
            </div>
            <div className="text-sm text-muted-foreground">
              {systemMetrics.cpu.cores} cores @ 3.2 GHz
            </div>
          </CardContent>
        </Card>

        {/* Memory Usage */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MemoryStick className="w-5 h-5 text-primary" />
              Memory Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Used Memory</span>
                <span>{systemMetrics.memory.used}GB / {systemMetrics.memory.total}GB</span>
              </div>
              <Progress value={systemMetrics.memory.percentage} className="h-2" />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Available:</span>
                <div className="font-semibold">{systemMetrics.memory.total - systemMetrics.memory.used}GB</div>
              </div>
              <div>
                <span className="text-muted-foreground">Cached:</span>
                <div className="font-semibold">4.2GB</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Network Activity */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="w-5 h-5 text-primary" />
              Network Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-muted-foreground">Download</span>
                <div className="text-2xl font-bold text-success">{systemMetrics.network.download}</div>
                <span className="text-xs text-muted-foreground">MB/s</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Upload</span>
                <div className="text-2xl font-bold text-warning">{systemMetrics.network.upload}</div>
                <span className="text-xs text-muted-foreground">MB/s</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Processes</span>
              <span className="font-semibold">{systemMetrics.processes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Uptime</span>
              <span className="font-semibold">{systemMetrics.uptime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Load Average</span>
              <span className="font-semibold">1.2, 1.4, 1.1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Platform</span>
              <span className="font-semibold">Windows 11 Pro</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}