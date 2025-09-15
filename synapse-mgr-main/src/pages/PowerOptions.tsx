import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Power, 
  Battery, 
  Moon,
  Sun,
  Monitor,
  Zap,
  Timer,
  AlertTriangle,
  Settings,
  Laptop
} from "lucide-react";

interface PowerProfile {
  name: string;
  description: string;
  active: boolean;
  settings: {
    displayTimeout: string;
    sleepTimeout: string;
    hibernateTimeout: string;
    cpuPower: string;
  };
}

const powerProfiles: PowerProfile[] = [
  {
    name: "Balanced",
    description: "Automatically balances performance with energy consumption",
    active: true,
    settings: {
      displayTimeout: "15 minutes",
      sleepTimeout: "30 minutes", 
      hibernateTimeout: "3 hours",
      cpuPower: "Automatic"
    }
  },
  {
    name: "Power Saver",
    description: "Saves energy by reducing system performance",
    active: false,
    settings: {
      displayTimeout: "5 minutes",
      sleepTimeout: "15 minutes",
      hibernateTimeout: "1 hour", 
      cpuPower: "50%"
    }
  },
  {
    name: "High Performance",
    description: "Favors performance over energy consumption",
    active: false,
    settings: {
      displayTimeout: "Never",
      sleepTimeout: "Never",
      hibernateTimeout: "Never",
      cpuPower: "100%"
    }
  }
];

export default function PowerOptions() {
  const [profiles, setProfiles] = useState(powerProfiles);
  const [fastStartup, setFastStartup] = useState(true);
  const [hibernation, setHibernation] = useState(true);
  const [adaptiveBrightness, setAdaptiveBrightness] = useState(true);

  const batteryStatus = {
    level: 85,
    status: "Charging",
    timeRemaining: "2h 45m until full",
    health: "Good"
  };

  const setActiveProfile = (profileName: string) => {
    const updated = profiles.map(profile => ({
      ...profile,
      active: profile.name === profileName
    }));
    setProfiles(updated);
  };

  const getBatteryIcon = () => {
    if (batteryStatus.level > 50) return <Battery className="w-5 h-5 text-success" />;
    if (batteryStatus.level > 20) return <Battery className="w-5 h-5 text-warning" />;
    return <Battery className="w-5 h-5 text-destructive" />;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Power Options</h1>
        <p className="text-muted-foreground">Manage power settings, battery usage, and energy efficiency</p>
      </div>

      {/* Power Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Battery Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {getBatteryIcon()}
              <div className="text-2xl font-bold text-foreground">{batteryStatus.level}%</div>
            </div>
            <p className="text-xs text-muted-foreground">{batteryStatus.status}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Time Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">{batteryStatus.timeRemaining}</div>
            <p className="text-xs text-muted-foreground">Until full charge</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Power Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">
              {profiles.find(p => p.active)?.name}
            </div>
            <p className="text-xs text-muted-foreground">Active power plan</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Battery Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-success">{batteryStatus.health}</div>
            <p className="text-xs text-muted-foreground">Overall condition</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="plans" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="plans">Power Plans</TabsTrigger>
          <TabsTrigger value="battery">Battery</TabsTrigger>
          <TabsTrigger value="sleep">Sleep & Hibernate</TabsTrigger>
          <TabsTrigger value="display">Display Power</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="plans" className="space-y-4">
          {/* Power Plans */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Power Plans
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profiles.map((profile, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-primary relative">
                        {profile.active && (
                          <div className="w-2 h-2 bg-primary rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{profile.name}</h3>
                        <p className="text-sm text-muted-foreground">{profile.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {profile.active && <Badge variant="default">Active</Badge>}
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setActiveProfile(profile.name)}
                        disabled={profile.active}
                      >
                        {profile.active ? "Active" : "Select"}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Display:</span>
                      <div className="font-medium">{profile.settings.displayTimeout}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Sleep:</span>
                      <div className="font-medium">{profile.settings.sleepTimeout}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Hibernate:</span>
                      <div className="font-medium">{profile.settings.hibernateTimeout}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">CPU Power:</span>
                      <div className="font-medium">{profile.settings.cpuPower}</div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Quick Power Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Fast Startup</h3>
                  <p className="text-sm text-muted-foreground">Speed up boot time by saving system state</p>
                </div>
                <Switch checked={fastStartup} onCheckedChange={setFastStartup} />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Hibernation</h3>
                  <p className="text-sm text-muted-foreground">Save session to disk and completely turn off</p>
                </div>
                <Switch checked={hibernation} onCheckedChange={setHibernation} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="battery" className="space-y-4">
          {/* Battery Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Battery className="w-5 h-5" />
                Battery Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Battery Saver</h3>
                  <div>
                    <label className="text-sm font-medium">Turn on battery saver at</label>
                    <Select defaultValue="20">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="30">30%</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Lower screen brightness in battery saver</span>
                    <Switch defaultChecked />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">Battery Usage</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Display</span>
                      <span>35%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>System</span>
                      <span>25%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Applications</span>
                      <span>40%</span>
                    </div>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Battery saver mode will automatically reduce background activity and push notifications to extend battery life.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sleep" className="space-y-4">
          {/* Sleep & Hibernate */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="w-5 h-5" />
                Sleep & Hibernate Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Sleep Settings</h3>
                  <div>
                    <label className="text-sm font-medium">Put computer to sleep after</label>
                    <Select defaultValue="30">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Allow wake timers</label>
                    <Select defaultValue="enabled">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="enabled">Enabled</SelectItem>
                        <SelectItem value="important">Important only</SelectItem>
                        <SelectItem value="disabled">Disabled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">Hibernate Settings</h3>
                  <div>
                    <label className="text-sm font-medium">Hibernate after</label>
                    <Select defaultValue="180">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="180">3 hours</SelectItem>
                        <SelectItem value="360">6 hours</SelectItem>
                        <SelectItem value="720">12 hours</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Enable hibernation</span>
                    <Switch checked={hibernation} onCheckedChange={setHibernation} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="display" className="space-y-4">
          {/* Display Power */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Display Power Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Display Timeout</h3>
                  <div>
                    <label className="text-sm font-medium">Turn off display after</label>
                    <Select defaultValue="15">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">Brightness Settings</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Adaptive brightness</span>
                    <Switch checked={adaptiveBrightness} onCheckedChange={setAdaptiveBrightness} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Dim display when on battery</span>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          {/* Advanced Power Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Advanced Power Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">Processor Power Management</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Minimum processor state</label>
                      <Select defaultValue="5">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5">5%</SelectItem>
                          <SelectItem value="25">25%</SelectItem>
                          <SelectItem value="50">50%</SelectItem>
                          <SelectItem value="100">100%</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Maximum processor state</label>
                      <Select defaultValue="100">
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50">50%</SelectItem>
                          <SelectItem value="75">75%</SelectItem>
                          <SelectItem value="90">90%</SelectItem>
                          <SelectItem value="100">100%</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">USB Power Management</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Allow computer to turn off USB devices</span>
                    <Switch defaultChecked />
                  </div>
                </div>
                
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">PCI Express Power Management</h3>
                  <div>
                    <label className="text-sm font-medium">Link State Power Management</label>
                    <Select defaultValue="moderate">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="off">Off</SelectItem>
                        <SelectItem value="moderate">Moderate power savings</SelectItem>
                        <SelectItem value="maximum">Maximum power savings</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Power Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Power className="w-8 h-8 text-destructive mx-auto mb-2" />
            <h3 className="font-semibold">Shutdown</h3>
            <p className="text-sm text-muted-foreground">Turn off computer</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Timer className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">Restart</h3>
            <p className="text-sm text-muted-foreground">Restart computer</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Moon className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">Sleep</h3>
            <p className="text-sm text-muted-foreground">Put computer to sleep</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Laptop className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">Hibernate</h3>
            <p className="text-sm text-muted-foreground">Save and hibernate</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}