import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Search, 
  Play, 
  Trash2,
  Download,
  Settings,
  Monitor,
  Globe,
  Code,
  Gamepad2,
  Palette
} from "lucide-react";

interface Application {
  name: string;
  version: string;
  category: string;
  size: string;
  status: "running" | "stopped" | "installed";
  icon: any;
  lastUsed: string;
}

const mockApps: Application[] = [
  { 
    name: "Visual Studio Code", 
    version: "1.85.2", 
    category: "Development", 
    size: "387 MB", 
    status: "running",
    icon: Code,
    lastUsed: "5 minutes ago"
  },
  { 
    name: "Google Chrome", 
    version: "120.0.6099", 
    category: "Web Browser", 
    size: "295 MB", 
    status: "running",
    icon: Globe,
    lastUsed: "2 minutes ago"
  },
  { 
    name: "Discord", 
    version: "0.0.31", 
    category: "Communication", 
    size: "156 MB", 
    status: "stopped",
    icon: Monitor,
    lastUsed: "1 hour ago"
  },
  { 
    name: "Steam", 
    version: "3.5.91", 
    category: "Gaming", 
    size: "1.2 GB", 
    status: "stopped",
    icon: Gamepad2,
    lastUsed: "3 hours ago"
  },
  { 
    name: "Adobe Photoshop", 
    version: "24.1.0", 
    category: "Graphics", 
    size: "2.1 GB", 
    status: "stopped",
    icon: Palette,
    lastUsed: "1 day ago"
  },
  { 
    name: "Spotify", 
    version: "1.2.26", 
    category: "Media", 
    size: "278 MB", 
    status: "running",
    icon: Monitor,
    lastUsed: "30 minutes ago"
  },
];

export default function Applications() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const categories = ["All", "Development", "Web Browser", "Communication", "Gaming", "Graphics", "Media"];
  
  const filteredApps = mockApps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const runningApps = mockApps.filter(app => app.status === "running");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "default";
      case "stopped":
        return "secondary";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Application Manager</h1>
        <p className="text-muted-foreground">Manage your installed applications and running processes</p>
      </div>

      {/* Running Applications Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Running Apps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{runningApps.length}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Apps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockApps.length}</div>
            <p className="text-xs text-muted-foreground">Installed applications</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Memory Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">4.8 GB</div>
            <p className="text-xs text-muted-foreground">By running apps</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search applications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Installed Applications
            <Badge variant="secondary" className="ml-auto">
              {filteredApps.length} apps
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredApps.map((app, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <app.icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{app.name}</h3>
                    <Badge variant={getStatusColor(app.status)} className="text-xs">
                      {app.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Version {app.version} • {app.category} • {app.size}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Last used: {app.lastUsed}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {app.status === "running" ? (
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Manage
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      Launch
                    </Button>
                  )}
                  <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Download className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">Install New App</h3>
            <p className="text-sm text-muted-foreground">Install from package file</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Monitor className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">System Apps</h3>
            <p className="text-sm text-muted-foreground">Manage system applications</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Settings className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">App Settings</h3>
            <p className="text-sm text-muted-foreground">Configure app preferences</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}