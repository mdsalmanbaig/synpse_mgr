import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Monitor, 
  Palette, 
  Sun, 
  Moon,
  Zap,
  RotateCw,
  Eye,
  Settings
} from "lucide-react";

interface DisplayDevice {
  name: string;
  resolution: string;
  refreshRate: string;
  isPrimary: boolean;
  isConnected: boolean;
  orientation: string;
}

const mockDisplays: DisplayDevice[] = [
  {
    name: "LG UltraWide 34WP65C",
    resolution: "3440 x 1440",
    refreshRate: "75 Hz",
    isPrimary: true,
    isConnected: true,
    orientation: "Landscape"
  },
  {
    name: "Dell S2721DS",
    resolution: "2560 x 1440", 
    refreshRate: "60 Hz",
    isPrimary: false,
    isConnected: true,
    orientation: "Portrait"
  }
];

export default function DisplaySettings() {
  const [displays] = useState(mockDisplays);
  const [brightness, setBrightness] = useState([75]);
  const [nightLight, setNightLight] = useState(true);
  const [hdr, setHdr] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Display Settings</h1>
        <p className="text-muted-foreground">Configure display devices, resolution, and visual preferences</p>
      </div>

      {/* Display Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Connected Displays</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{displays.filter(d => d.isConnected).length}</div>
            <p className="text-xs text-muted-foreground">Active monitors</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Primary Display</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">3440x1440</div>
            <p className="text-xs text-muted-foreground">75 Hz refresh rate</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Color Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-foreground">sRGB</div>
            <p className="text-xs text-muted-foreground">Standard color space</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">HDR Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-muted-foreground">Disabled</div>
            <p className="text-xs text-muted-foreground">High dynamic range</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="displays" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="displays">Display Devices</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="color">Color & HDR</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="displays" className="space-y-4">
          {/* Display Devices */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Connected Displays
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {displays.map((display, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-primary/10 rounded border-2 border-primary/20 flex items-center justify-center">
                      <Monitor className="w-6 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{display.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={display.isPrimary ? "default" : "secondary"}>
                          {display.isPrimary ? "Primary" : "Secondary"}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{display.resolution}</span>
                        <span className="text-sm text-muted-foreground">{display.refreshRate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                    {!display.isPrimary && (
                      <Button variant="outline" size="sm">
                        Make Primary
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Display Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Resolution & Refresh Rate</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Resolution</label>
                  <Select defaultValue="3440x1440">
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3440x1440">3440 x 1440 (Recommended)</SelectItem>
                      <SelectItem value="2560x1080">2560 x 1080</SelectItem>
                      <SelectItem value="1920x1080">1920 x 1080</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Refresh Rate</label>
                  <Select defaultValue="75">
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="75">75 Hz (Recommended)</SelectItem>
                      <SelectItem value="60">60 Hz</SelectItem>
                      <SelectItem value="59">59 Hz</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Display Orientation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Orientation</label>
                  <Select defaultValue="landscape">
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="landscape">Landscape</SelectItem>
                      <SelectItem value="portrait">Portrait</SelectItem>
                      <SelectItem value="landscape-flipped">Landscape (Flipped)</SelectItem>
                      <SelectItem value="portrait-flipped">Portrait (Flipped)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Scaling</label>
                  <Select defaultValue="100">
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="100">100% (Recommended)</SelectItem>
                      <SelectItem value="125">125%</SelectItem>
                      <SelectItem value="150">150%</SelectItem>
                      <SelectItem value="175">175%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          {/* Appearance Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Appearance & Personalization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Brightness</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Display brightness</span>
                    <span className="text-sm font-medium">{brightness[0]}%</span>
                  </div>
                  <Slider
                    value={brightness}
                    onValueChange={setBrightness}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Moon className="w-5 h-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Night Light</h3>
                      <p className="text-sm text-muted-foreground">Reduce blue light for better sleep</p>
                    </div>
                  </div>
                  <Switch checked={nightLight} onCheckedChange={setNightLight} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Auto Brightness</h3>
                      <p className="text-sm text-muted-foreground">Adjust brightness based on ambient light</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="color" className="space-y-4">
          {/* Color & HDR Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Color Management & HDR
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Color Profile</h3>
                <Select defaultValue="srgb">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="srgb">sRGB (Standard)</SelectItem>
                    <SelectItem value="adobergb">Adobe RGB</SelectItem>
                    <SelectItem value="displayp3">Display P3</SelectItem>
                    <SelectItem value="rec2020">Rec. 2020</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">HDR (High Dynamic Range)</h3>
                  <p className="text-sm text-muted-foreground">Enhanced contrast and color range</p>
                </div>
                <Switch checked={hdr} onCheckedChange={setHdr} />
              </div>

              {hdr && (
                <div className="pl-4 border-l-2 border-primary/20 space-y-3">
                  <div>
                    <label className="text-sm font-medium">HDR Brightness</label>
                    <Select defaultValue="400">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="400">400 nits</SelectItem>
                        <SelectItem value="600">600 nits</SelectItem>
                        <SelectItem value="1000">1000 nits</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Tone Mapping</label>
                    <Select defaultValue="auto">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Automatic</SelectItem>
                        <SelectItem value="preserve">Preserve Color</SelectItem>
                        <SelectItem value="enhance">Enhance Details</SelectItem>
                      </SelectContent>
                    </Select>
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
                <Zap className="w-5 h-5" />
                Advanced Display Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Power Management</h3>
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
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold">Graphics Settings</h3>
                  <div>
                    <label className="text-sm font-medium">GPU Preference</label>
                    <Select defaultValue="high">
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High Performance</SelectItem>
                        <SelectItem value="power">Power Saving</SelectItem>
                        <SelectItem value="auto">Automatic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Variable Refresh Rate (VRR)</h3>
                    <p className="text-sm text-muted-foreground">Reduce screen tearing in games</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">GPU Scheduling</h3>
                    <p className="text-sm text-muted-foreground">Hardware-accelerated GPU scheduling</p>
                  </div>
                  <Switch defaultChecked />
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
            <RotateCw className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">Detect Displays</h3>
            <p className="text-sm text-muted-foreground">Scan for new display devices</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Palette className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">Calibrate Color</h3>
            <p className="text-sm text-muted-foreground">Adjust display color accuracy</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Monitor className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">Display Profiles</h3>
            <p className="text-sm text-muted-foreground">Manage color profiles</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}