import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Wifi, 
  WifiOff, 
  Cable, 
  Settings, 
  Shield,
  Globe,
  Router,
  Smartphone,
  Signal,
  Lock
} from "lucide-react";

interface NetworkAdapter {
  name: string;
  type: "ethernet" | "wifi" | "bluetooth";
  status: "connected" | "disconnected" | "limited";
  ip: string;
  mac: string;
  speed?: string;
  signal?: number;
}

const mockAdapters: NetworkAdapter[] = [
  {
    name: "Intel Ethernet Connection",
    type: "ethernet",
    status: "connected",
    ip: "192.168.1.142",
    mac: "A4:BB:6D:8B:74:C1",
    speed: "1 Gbps"
  },
  {
    name: "Intel WiFi 6E AX210",
    type: "wifi", 
    status: "connected",
    ip: "192.168.1.143",
    mac: "7C:10:C9:2A:5F:B8",
    speed: "866 Mbps",
    signal: 85
  }
];

export default function NetworkSettings() {
  const [adapters] = useState(mockAdapters);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [ethernetEnabled, setEthernetEnabled] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "default";
      case "disconnected":
        return "secondary";
      case "limited":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getAdapterIcon = (type: string) => {
    switch (type) {
      case "ethernet":
        return <Cable className="w-5 h-5 text-primary" />;
      case "wifi":
        return <Wifi className="w-5 h-5 text-primary" />;
      default:
        return <Router className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Network Settings</h1>
        <p className="text-muted-foreground">Configure network adapters and connectivity options</p>
      </div>

      {/* Network Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Connection Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">Connected</div>
            <p className="text-xs text-muted-foreground">Internet access available</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Download Speed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">125.4 Mbps</div>
            <p className="text-xs text-muted-foreground">Current speed</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upload Speed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">32.1 Mbps</div>
            <p className="text-xs text-muted-foreground">Current speed</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Adapters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{adapters.filter(a => a.status === "connected").length}</div>
            <p className="text-xs text-muted-foreground">Of {adapters.length} total</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="adapters" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="adapters">Network Adapters</TabsTrigger>
          <TabsTrigger value="wifi">WiFi Settings</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="adapters" className="space-y-4">
          {/* Network Adapters */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Router className="w-5 h-5" />
                Network Adapters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {adapters.map((adapter, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-4">
                    {getAdapterIcon(adapter.type)}
                    <div>
                      <h3 className="font-semibold">{adapter.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={getStatusColor(adapter.status)}>
                          {adapter.status}
                        </Badge>
                        {adapter.speed && (
                          <span className="text-sm text-muted-foreground">{adapter.speed}</span>
                        )}
                        {adapter.signal && (
                          <div className="flex items-center gap-1">
                            <Signal className="w-4 h-4" />
                            <span className="text-sm">{adapter.signal}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-mono">{adapter.ip}</div>
                    <div className="text-muted-foreground">{adapter.mac}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wifi" className="space-y-4">
          {/* WiFi Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wifi className="w-5 h-5" />
                WiFi Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">WiFi Adapter</h3>
                  <p className="text-sm text-muted-foreground">Enable or disable WiFi connectivity</p>
                </div>
                <Switch checked={wifiEnabled} onCheckedChange={setWifiEnabled} />
              </div>

              {wifiEnabled && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Current Network</label>
                    <div className="mt-1 p-3 bg-secondary/50 rounded border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Wifi className="w-4 h-4" />
                          <span className="font-medium">Home_Network_5G</span>
                          <Lock className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <Badge variant="default">Connected</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Security Type</label>
                      <Select defaultValue="wpa3">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wpa3">WPA3-Personal</SelectItem>
                          <SelectItem value="wpa2">WPA2-Personal</SelectItem>
                          <SelectItem value="open">Open</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Frequency Band</label>
                      <Select defaultValue="auto">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto">Automatic</SelectItem>
                          <SelectItem value="2.4">2.4 GHz</SelectItem>
                          <SelectItem value="5">5 GHz</SelectItem>
                          <SelectItem value="6">6 GHz</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          {/* Advanced Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Advanced Network Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">DNS Configuration</h3>
                  <div>
                    <label className="text-sm font-medium">Primary DNS</label>
                    <Input className="mt-1" defaultValue="8.8.8.8" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Secondary DNS</label>
                    <Input className="mt-1" defaultValue="8.8.4.4" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">IP Configuration</h3>
                  <div>
                    <label className="text-sm font-medium">IP Assignment</label>
                    <Select defaultValue="dhcp">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dhcp">Automatic (DHCP)</SelectItem>
                        <SelectItem value="static">Static IP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Gateway</label>
                    <Input className="mt-1" defaultValue="192.168.1.1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          {/* Security Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Network Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Firewall</h3>
                    <p className="text-sm text-muted-foreground">Windows Defender Firewall protection</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Network Discovery</h3>
                    <p className="text-sm text-muted-foreground">Allow this device to be discovered on the network</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">File Sharing</h3>
                    <p className="text-sm text-muted-foreground">Enable network file and printer sharing</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Globe className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">Network Troubleshooter</h3>
            <p className="text-sm text-muted-foreground">Diagnose and fix network issues</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Router className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">Reset Network</h3>
            <p className="text-sm text-muted-foreground">Reset all network adapters</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Smartphone className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">Mobile Hotspot</h3>
            <p className="text-sm text-muted-foreground">Share internet connection</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}