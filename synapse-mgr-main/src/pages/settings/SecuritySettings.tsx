import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  Lock, 
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Scan,
  Key,
  Globe,
  UserX
} from "lucide-react";

interface SecurityThreat {
  id: string;
  type: "malware" | "virus" | "suspicious" | "phishing";
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  detected: string;
  status: "quarantined" | "removed" | "ignored";
}

interface SecurityFeature {
  name: string;
  description: string;
  enabled: boolean;
  status: "good" | "warning" | "error";
  icon: any;
}

const mockThreats: SecurityThreat[] = [
  {
    id: "1",
    type: "malware",
    severity: "high",
    description: "Potentially unwanted program detected in Downloads",
    detected: "2024-01-22 10:30",
    status: "quarantined"
  },
  {
    id: "2", 
    type: "suspicious",
    severity: "medium",
    description: "Suspicious network activity from unknown process",
    detected: "2024-01-21 15:45",
    status: "removed"
  }
];

const securityFeatures: SecurityFeature[] = [
  {
    name: "Real-time Protection",
    description: "Continuously monitors for threats",
    enabled: true,
    status: "good",
    icon: Shield
  },
  {
    name: "Firewall",
    description: "Blocks unauthorized network access",
    enabled: true,
    status: "good", 
    icon: Lock
  },
  {
    name: "Browser Protection",
    description: "Protects against malicious websites",
    enabled: true,
    status: "good",
    icon: Globe
  },
  {
    name: "Email Protection",
    description: "Scans email attachments for threats",
    enabled: false,
    status: "warning",
    icon: AlertTriangle
  }
];

export default function SecuritySettings() {
  const [threats] = useState(mockThreats);
  const [features, setFeatures] = useState(securityFeatures);
  const [lastScan] = useState("2024-01-22 08:00");

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-gradient-danger";
      case "high":
        return "bg-destructive";
      case "medium":
        return "bg-warning";
      case "low":
        return "bg-secondary";
      default:
        return "bg-secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="w-5 h-5 text-success" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "error":
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <CheckCircle className="w-5 h-5 text-success" />;
    }
  };

  const toggleFeature = (index: number) => {
    const updated = [...features];
    updated[index].enabled = !updated[index].enabled;
    updated[index].status = updated[index].enabled ? "good" : "warning";
    setFeatures(updated);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Security Center</h1>
        <p className="text-muted-foreground">Monitor and configure system security features</p>
      </div>

      {/* Security Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Security Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <div className="text-lg font-bold text-success">Protected</div>
            </div>
            <p className="text-xs text-muted-foreground">All systems secure</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Threats Detected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{threats.length}</div>
            <p className="text-xs text-muted-foreground">Total threats found</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Last Scan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">Today</div>
            <p className="text-xs text-muted-foreground">{lastScan}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Protection Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-success">High</div>
            <p className="text-xs text-muted-foreground">Real-time protection active</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="protection" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="protection">Protection</TabsTrigger>
          <TabsTrigger value="threats">Threats</TabsTrigger>
          <TabsTrigger value="firewall">Firewall</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="protection" className="space-y-4">
          {/* Protection Features */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Icon className="w-6 h-6 text-primary" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{feature.name}</h3>
                          {getStatusIcon(feature.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                    <Switch 
                      checked={feature.enabled} 
                      onCheckedChange={() => toggleFeature(index)}
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* System Scan */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scan className="w-5 h-5" />
                System Scan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Full System Scan</h3>
                  <p className="text-sm text-muted-foreground">Last scan: {lastScan}</p>
                </div>
                <Button>
                  <Scan className="w-4 h-4 mr-2" />
                  Start Scan
                </Button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Scan progress</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Scanned 245,832 files • Found 2 threats • Scan completed
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="threats" className="space-y-4">
          {/* Threat History */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Threat Detection History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {threats.length > 0 ? (
                <div className="space-y-4">
                  {threats.map((threat) => (
                    <div key={threat.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(threat.severity)}`} />
                        <div>
                          <h3 className="font-semibold capitalize">{threat.type} Detected</h3>
                          <p className="text-sm text-muted-foreground">{threat.description}</p>
                          <p className="text-xs text-muted-foreground">Detected: {threat.detected}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={threat.status === "removed" ? "default" : "secondary"}>
                          {threat.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Threats Detected</h3>
                  <p className="text-muted-foreground">Your system is clean and secure.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="firewall" className="space-y-4">
          {/* Firewall Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Windows Defender Firewall
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Domain Networks</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Firewall enabled</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Block incoming connections</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Notify when blocked</span>
                    <Switch />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">Private Networks</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Firewall enabled</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Block incoming connections</span>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Notify when blocked</span>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Firewall Rules</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Allow Google Chrome</span>
                  <Badge variant="default">Allowed</Badge>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Block untrusted applications</span>
                  <Badge variant="destructive">Blocked</Badge>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Allow Windows Update</span>
                  <Badge variant="default">Allowed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-4">
          {/* Privacy Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Privacy Protection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Location Services</h3>
                    <p className="text-sm text-muted-foreground">Allow apps to access your location</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Camera Access</h3>
                    <p className="text-sm text-muted-foreground">Allow apps to access your camera</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Microphone Access</h3>
                    <p className="text-sm text-muted-foreground">Allow apps to access your microphone</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Telemetry Data</h3>
                    <p className="text-sm text-muted-foreground">Send diagnostic data to Microsoft</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          {/* Advanced Security */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                Advanced Security Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Secure Boot</h3>
                    <p className="text-sm text-muted-foreground">Verify system integrity at startup</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">BitLocker Encryption</h3>
                    <p className="text-sm text-muted-foreground">Encrypt your hard drive</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Windows Defender Application Guard</h3>
                    <p className="text-sm text-muted-foreground">Isolate untrusted websites</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Controlled Folder Access</h3>
                    <p className="text-sm text-muted-foreground">Protect folders from ransomware</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Scan className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">Quick Scan</h3>
            <p className="text-sm text-muted-foreground">Scan for threats now</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Shield className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">Security Report</h3>
            <p className="text-sm text-muted-foreground">View detailed report</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Lock className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">Quarantine</h3>
            <p className="text-sm text-muted-foreground">Manage quarantined files</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <UserX className="w-8 h-8 text-destructive mx-auto mb-2" />
            <h3 className="font-semibold">Block Apps</h3>
            <p className="text-sm text-muted-foreground">Manage blocked applications</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}