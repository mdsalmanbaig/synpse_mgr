import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Usb, 
  HardDrive, 
  FolderOpen, 
  Power,
  Info,
  Shield,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface UsbDevice {
  name: string;
  type: string;
  capacity: string;
  used: string;
  available: string;
  usedPercentage: number;
  status: "connected" | "safely_removable" | "in_use";
  fileSystem: string;
  mountPoint: string;
  manufacturer: string;
}

const mockUsbDevices: UsbDevice[] = [
  {
    name: "Kingston DataTraveler",
    type: "USB 3.0 Flash Drive",
    capacity: "32 GB",
    used: "18.4 GB",
    available: "13.6 GB",
    usedPercentage: 58,
    status: "connected",
    fileSystem: "NTFS",
    mountPoint: "D:\\",
    manufacturer: "Kingston Technology"
  },
  {
    name: "SanDisk Ultra",
    type: "USB 3.1 Flash Drive", 
    capacity: "128 GB",
    used: "95.2 GB",
    available: "32.8 GB",
    usedPercentage: 74,
    status: "in_use",
    fileSystem: "exFAT",
    mountPoint: "E:\\",
    manufacturer: "SanDisk Corporation"
  },
  {
    name: "Seagate Backup Plus",
    type: "USB 3.0 External HDD",
    capacity: "2 TB",
    used: "756 GB",
    available: "1.3 TB",
    usedPercentage: 37,
    status: "safely_removable",
    fileSystem: "NTFS",
    mountPoint: "F:\\",
    manufacturer: "Seagate Technology"
  }
];

export default function UsbDevices() {
  const [devices] = useState(mockUsbDevices);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "connected":
        return { color: "success", icon: CheckCircle, text: "Connected" };
      case "safely_removable":
        return { color: "warning", icon: Info, text: "Safe to Remove" };
      case "in_use":
        return { color: "destructive", icon: AlertTriangle, text: "In Use" };
      default:
        return { color: "secondary", icon: Info, text: "Unknown" };
    }
  };

  const getUsageColor = (percentage: number) => {
    if (percentage > 90) return "destructive";
    if (percentage > 75) return "warning";
    return "primary";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">USB Device Manager</h1>
        <p className="text-muted-foreground">Monitor and manage connected USB storage devices</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Connected Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{devices.length}</div>
            <p className="text-xs text-muted-foreground">USB devices detected</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">2.16 TB</div>
            <p className="text-xs text-muted-foreground">Combined storage</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Available Space</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">1.35 TB</div>
            <p className="text-xs text-muted-foreground">Free space available</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Safe to Remove</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {devices.filter(d => d.status === "safely_removable").length}
            </div>
            <p className="text-xs text-muted-foreground">Ready for ejection</p>
          </CardContent>
        </Card>
      </div>

      {/* Device List */}
      <div className="space-y-4">
        {devices.map((device, index) => {
          const statusInfo = getStatusInfo(device.status);
          const StatusIcon = statusInfo.icon;
          
          return (
            <Card key={index} className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Usb className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{device.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {device.type} • {device.manufacturer}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={statusInfo.color === "success" ? "default" : 
                               statusInfo.color === "warning" ? "secondary" : "destructive"}
                      className="flex items-center gap-1"
                    >
                      <StatusIcon className="w-3 h-3" />
                      {statusInfo.text}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Power className="w-4 h-4 mr-2" />
                      Eject
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Storage Usage */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Storage Usage</span>
                    <span>{device.used} / {device.capacity} ({device.usedPercentage}%)</span>
                  </div>
                  <Progress 
                    value={device.usedPercentage} 
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Used: {device.used}</span>
                    <span>Available: {device.available}</span>
                  </div>
                </div>
                
                {/* Device Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div>
                    <span className="text-sm text-muted-foreground">Mount Point</span>
                    <div className="font-mono text-sm font-semibold">{device.mountPoint}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">File System</span>
                    <div className="font-semibold">{device.fileSystem}</div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Capacity</span>
                    <div className="font-semibold">{device.capacity}</div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm">
                    <FolderOpen className="w-4 h-4 mr-2" />
                    Open in Explorer
                  </Button>
                  <Button variant="outline" size="sm">
                    <HardDrive className="w-4 h-4 mr-2" />
                    Properties
                  </Button>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Scan for Errors
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* No devices message (hidden when devices exist) */}
      {devices.length === 0 && (
        <Card className="shadow-card">
          <CardContent className="p-12 text-center">
            <Usb className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No USB Devices Connected</h3>
            <p className="text-muted-foreground">
              Connect a USB storage device to see it here. Devices will be automatically detected.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Device Detection Info */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5" />
            Device Detection Information
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>• USB devices are automatically detected when connected</p>
          <p>• Always safely eject devices before removal to prevent data loss</p>
          <p>• Supported file systems: NTFS, FAT32, exFAT, ext4</p>
          <p>• USB 2.0, 3.0, and 3.1 devices are supported</p>
        </CardContent>
      </Card>
    </div>
  );
}