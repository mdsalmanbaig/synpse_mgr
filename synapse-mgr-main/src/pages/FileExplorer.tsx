import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  FolderOpen, 
  File, 
  Search, 
  Home, 
  ArrowLeft,
  Download,
  FileText,
  Image,
  Music,
  Video,
  Archive
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FileItem {
  name: string;
  type: "folder" | "file";
  size?: string;
  modified: string;
  extension?: string;
}

const mockFiles: FileItem[] = [
  { name: "Documents", type: "folder", modified: "2024-01-15" },
  { name: "Downloads", type: "folder", modified: "2024-01-20" },
  { name: "Pictures", type: "folder", modified: "2024-01-18" },
  { name: "Videos", type: "folder", modified: "2024-01-12" },
  { name: "Music", type: "folder", modified: "2024-01-10" },
  { name: "report.pdf", type: "file", size: "2.4 MB", modified: "2024-01-22", extension: "pdf" },
  { name: "presentation.pptx", type: "file", size: "15.7 MB", modified: "2024-01-21", extension: "pptx" },
  { name: "photo.jpg", type: "file", size: "3.2 MB", modified: "2024-01-20", extension: "jpg" },
  { name: "song.mp3", type: "file", size: "4.8 MB", modified: "2024-01-19", extension: "mp3" },
  { name: "archive.zip", type: "file", size: "125.3 MB", modified: "2024-01-18", extension: "zip" },
];

export default function FileExplorer() {
  const [currentPath, setCurrentPath] = useState("C:\\Users\\Admin");
  const [searchQuery, setSearchQuery] = useState("");
  const [files] = useState(mockFiles);

  const getFileIcon = (item: FileItem) => {
    if (item.type === "folder") {
      return <FolderOpen className="w-5 h-5 text-primary" />;
    }
    
    switch (item.extension?.toLowerCase()) {
      case "pdf":
      case "doc":
      case "docx":
      case "txt":
        return <FileText className="w-5 h-5 text-destructive" />;
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return <Image className="w-5 h-5 text-success" />;
      case "mp3":
      case "wav":
      case "flac":
        return <Music className="w-5 h-5 text-warning" />;
      case "mp4":
      case "avi":
      case "mkv":
        return <Video className="w-5 h-5 text-primary" />;
      case "zip":
      case "rar":
      case "7z":
        return <Archive className="w-5 h-5 text-muted-foreground" />;
      default:
        return <File className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">File Explorer</h1>
        <p className="text-muted-foreground">Browse and manage your files and folders</p>
      </div>

      {/* Navigation and Search */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button variant="outline" size="sm">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="text-sm text-muted-foreground mb-2">Current Path:</div>
              <div className="font-mono text-sm bg-secondary/50 p-2 rounded border">
                {currentPath}
              </div>
            </div>
            <div className="w-80">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search files and folders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5" />
            Files and Folders
            <Badge variant="secondary" className="ml-auto">
              {filteredFiles.length} items
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 py-2 border-b border-border text-sm font-medium text-muted-foreground">
              <div className="col-span-6">Name</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Size</div>
              <div className="col-span-2">Modified</div>
            </div>

            {/* File Items */}
            {filteredFiles.map((file, index) => (
              <div
                key={index}
                className={cn(
                  "grid grid-cols-12 gap-4 py-3 px-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer group",
                  file.type === "folder" && "hover:bg-primary/5"
                )}
              >
                <div className="col-span-6 flex items-center gap-3">
                  {getFileIcon(file)}
                  <span className="font-medium truncate">{file.name}</span>
                </div>
                <div className="col-span-2 flex items-center">
                  <Badge variant={file.type === "folder" ? "default" : "secondary"} className="text-xs">
                    {file.type === "folder" ? "Folder" : file.extension?.toUpperCase() || "File"}
                  </Badge>
                </div>
                <div className="col-span-2 flex items-center text-sm text-muted-foreground">
                  {file.size || "-"}
                </div>
                <div className="col-span-2 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{file.modified}</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Download className="w-4 h-4" />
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
            <FolderOpen className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">New Folder</h3>
            <p className="text-sm text-muted-foreground">Create a new folder</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Download className="w-8 h-8 text-success mx-auto mb-2" />
            <h3 className="font-semibold">Upload Files</h3>
            <p className="text-sm text-muted-foreground">Upload files to this location</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-hover transition-all cursor-pointer">
          <CardContent className="p-4 text-center">
            <Search className="w-8 h-8 text-warning mx-auto mb-2" />
            <h3 className="font-semibold">Advanced Search</h3>
            <p className="text-sm text-muted-foreground">Search with filters</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}