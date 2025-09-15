import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  HardDrive, 
  Database, 
  Trash2,
  BarChart3,
  FolderOpen,
  Settings,
  Download,
  AlertTriangle,
  CheckCircle,
  Archive
} from "lucide-react";

interface StorageDevice {
  name: string;
  type: "SSD" | "HDD" | "USB" | "Network";
  capacity: string;
  used: string;
  free: string;
  usedPercentage: number;
  health: "Excellent" | "Good" | "Warning" | "Critical";
  temperature: string;
  filesystem: string;
}

interface LargeFile {
  name: string;
  path: string;
  size: string;
  lastModified: string;
  type: string;
}

const mockStorageDevices: StorageDevice[] = [
  {
    name: "Samsung SSD 980 PRO",
    type: "SSD",
    capacity: "1 TB",
    used: "756 GB",
    free: "244 GB",
    usedPercentage: 76,
    health: "Excellent",
    temperature: "45°C",
    filesystem: "NTFS"
  },
  {
    name: "Seagate Backup Plus",
    type: "HDD", 
    capacity: "2 TB",
    used: "1.2 TB",
    free: "800 GB",
    usedPercentage: 60,
    health: "Good",
    temperature: "42°C",
    filesystem: "NTFS"
  },
  {
    name: "Kingston DataTraveler",
    type: "USB",
    capacity: "32 GB",
    used: "18.4 GB",
    free: "13.6 GB",
    usedPercentage: 58,
    health: "Good",
    temperature: "35°C",
    filesystem: "exFAT"
  }
];

const mockLargeFiles: LargeFile[] = [
  {
    name: "game_installer.exe",
    path: "C:\\Downloads\\",
    size: "45.7 GB",
    lastModified: "2024-01-20",
    type: "Application"
  },
  {
    name: "video_project.mp4",
    path: "C:\\Users\\Videos\\",
    size: "12.3 GB",
    lastModified: "2024-01-19",
    type: "Video"
  },
  {
    name: "backup_archive.zip",
    path: "C:\\Backup\\",
    size: "8.9 GB",
    lastModified: "2024-01-15",
    type: "Archive"
  }
];

export default function StorageSettings() {
  const [storageDevices] = useState(mockStorageDevices);
  const [largeFiles] = useState(mockLargeFiles);

  const getHealthColor = (health: string) => {
    switch (health) {
      case "Excellent":
        return "text-success";
      case "Good":
        return "text-success";
      case "Warning":
        return "text-warning";
      case "Critical":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case "Excellent":
      case "Good":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "Warning":
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case "Critical":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return <CheckCircle className="w-4 h-4 text-success" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "SSD":
        return <Database className="w-5 h-5 text-primary" />;
      case "HDD":
        return <HardDrive className="w-5 h-5 text-primary" />;
      case "USB":
        return <Download className="w-5 h-5 text-primary" />;
      default:
        return <HardDrive className="w-5 h-5 text-primary" />;
    }
  };

  const getUsageColor = (percentage: number) => {
    if (percentage > 90) return "text-destructive";
    if (percentage > 75) return "text-warning";
    return "text-primary";
  };

  const totalCapacity = storageDevices.reduce((acc, device) => {
    const capacity = parseFloat(device.capacity.replace(/[^\d.]/g, ''));
    return acc + capacity;
  }, 0);

  const totalUsed = storageDevices.reduce((acc, device) => {
    const used = parseFloat(device.used.replace(/[^\d.]/g, ''));
    return acc + used;
  }, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Storage Management</h1>
        <p className="text-muted-foreground">Monitor disk usage, manage storage devices, and optimize space</p>
      </div>

      {/* Storage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Storage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalCapacity.toFixed(1)} TB</div>
            <p className="text-xs text-muted-foreground">Across {storageDevices.length} devices</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Used Space</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{totalUsed.toFixed(1)} TB</div>
            <p className="text-xs text-muted-foreground">{Math.round((totalUsed / totalCapacity) * 100)}% of total</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available Space</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{(totalCapacity - totalUsed).toFixed(1)} TB</div>
            <p className="text-xs text-muted-foreground">Free space remaining</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Health Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-success">Good</div>
            <p className="text-xs text-muted-foreground">All devices healthy</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="devices" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="devices">Storage Devices</TabsTrigger>
          <TabsTrigger value="usage">Disk Usage</TabsTrigger>
          <TabsTrigger value="cleanup">Disk Cleanup</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
        </TabsList>

        <TabsContent value="devices" className="space-y-4">
          {/* Storage Devices */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="w-5 h-5" />
                Storage Devices
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {storageDevices.map((device, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      {getTypeIcon(device.type)}
                      <div>
                        <h3 className="font-semibold">{device.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">{device.type}</Badge>
                          <span className="text-sm text-muted-foreground">{device.filesystem}</span>
                          <div className="flex items-center gap-1">
                            {getHealthIcon(device.health)}
                            <span className={`text-sm ${getHealthColor(device.health)}`}>
                              {device.health}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Temperature</div>
                      <div className="font-semibold">{device.temperature}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Storage Usage</span>
                      <span className={getUsageColor(device.usedPercentage)}>
                        {device.used} / {device.capacity} ({device.usedPercentage}%)
                      </span>
                    </div>
                    <Progress value={device.usedPercentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Used: {device.used}</span>
                      <span>Free: {device.free}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm">
                      <FolderOpen className="w-4 h-4 mr-2" />
                      Browse
                    </Button>
                    <Button variant="outline" size="sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analyze
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Properties
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          {/* Disk Usage Analysis */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Disk Usage by File Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary rounded" />
                    <span className="text-sm">Documents</span>
                  </div>
                  <div className="text-sm font-semibold">45.2 GB</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-success rounded" />
                    <span className="text-sm">Media Files</span>
                  </div>
                  <div className="text-sm font-semibold">123.8 GB</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-warning rounded" />
                    <span className="text-sm">Applications</span>
                  </div>
                  <div className="text-sm font-semibold">89.3 GB</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-destructive rounded" />
                    <span className="text-sm">System Files</span>
                  </div>
                  <div className="text-sm font-semibold">67.1 GB</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-muted rounded" />
                    <span className="text-sm">Other</span>
                  </div>
                  <div className="text-sm font-semibold">23.4 GB</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Archive className="w-5 h-5" />
                Large Files
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {largeFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div>
                      <h4 className="font-semibold">{file.name}</h4>
                      <p className="text-sm text-muted-foreground">{file.path}</p>
                      <p className="text-xs text-muted-foreground">Modified: {file.lastModified}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{file.size}</div>
                      <Badge variant="secondary" className="text-xs">{file.type}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cleanup" className="space-y-4">
          {/* Disk Cleanup */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trash2 className="w-5 h-5" />
                Disk Cleanup
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <h3 className="font-semibold">Temporary Files</h3>
                    <p className="text-sm text-muted-foreground">System and application temporary files</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">2.4 GB</div>
                    <Button variant="outline" size="sm" className="mt-1">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clean
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <h3 className="font-semibold">Recycle Bin</h3>
                    <p className="text-sm text-muted-foreground">Files in recycle bin</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">756 MB</div>
                    <Button variant="outline" size="sm" className="mt-1">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Empty
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <h3 className="font-semibold">Browser Cache</h3>
                    <p className="text-sm text-muted-foreground">Cached web content</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">1.2 GB</div>
                    <Button variant="outline" size="sm" className="mt-1">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <h3 className="font-semibold">System Logs</h3>
                    <p className="text-sm text-muted-foreground">Old system log files</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">456 MB</div>
                    <Button variant="outline" size="sm" className="mt-1">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Total Space to Free</h3>
                    <p className="text-sm text-muted-foreground">Estimated space that can be recovered</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-success">4.8 GB</div>
                    <Button className="mt-2">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clean All
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          {/* Storage Optimization */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Storage Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border border-border">
                  <CardContent className="p-4 text-center">
                    <HardDrive className="w-8 h-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold">Defragment Drives</h3>
                    <p className="text-sm text-muted-foreground mb-3">Optimize hard drive performance</p>
                    <Button variant="outline" size="sm">
                      Start Defrag
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="border border-border">
                  <CardContent className="p-4 text-center">
                    <Database className="w-8 h-8 text-success mx-auto mb-2" />
                    <h3 className="font-semibold">Optimize SSDs</h3>
                    <p className="text-sm text-muted-foreground mb-3">TRIM and optimize solid state drives</p>
                    <Button variant="outline" size="sm">
                      Optimize
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="border border-border">
                  <CardContent className="p-4 text-center">
                    <Archive className="w-8 h-8 text-warning mx-auto mb-2" />
                    <h3 className="font-semibold">Compress Files</h3>
                    <p className="text-sm text-muted-foreground mb-3">Enable file compression to save space</p>
                    <Button variant="outline" size="sm">
                      Enable
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="border border-border">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 text-destructive mx-auto mb-2" />
                    <h3 className="font-semibold">Storage Sense</h3>
                    <p className="text-sm text-muted-foreground mb-3">Automatically free up space</p>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-4">
          {/* Backup Settings */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Backup & Restore
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">File History</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Automatically back up files from your libraries, desktop, contacts, and favorites
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">Enabled</Badge>
                    <span className="text-sm text-muted-foreground">Last backup: 2 hours ago</span>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3">
                    Configure
                  </Button>
                </div>
                
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">System Image Backup</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Create a complete backup of your system drive
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Not configured</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3">
                    Set up backup
                  </Button>
                </div>
                
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">Cloud Storage Sync</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Sync files with OneDrive, Google Drive, or other cloud services
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="default">OneDrive Active</Badge>
                    <span className="text-sm text-muted-foreground">15.2 GB / 100 GB used</span>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3">
                    Manage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}