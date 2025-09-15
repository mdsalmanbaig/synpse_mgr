import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SystemCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

export function SystemCard({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  variant = "default",
  className 
}: SystemCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "border-success/20 bg-gradient-to-br from-success/5 to-transparent";
      case "warning":
        return "border-warning/20 bg-gradient-to-br from-warning/5 to-transparent";
      case "danger":
        return "border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent";
      default:
        return "border-border";
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      case "danger":
        return "text-destructive";
      default:
        return "text-primary";
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-success";
      case "down":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className={cn(
      "shadow-card hover:shadow-hover transition-all duration-300",
      getVariantStyles(),
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={cn("h-5 w-5", getIconColor())} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {description && (
          <p className={cn("text-xs mt-1", getTrendColor())}>
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}