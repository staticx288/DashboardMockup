import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "optimal" | "warning" | "critical";
  showIcon?: boolean;
}

export default function StatusBadge({ status, showIcon = true }: StatusBadgeProps) {
  const configs = {
    optimal: {
      label: "Optimal",
      icon: CheckCircle,
      className: "bg-success/10 text-success border-success/20",
    },
    warning: {
      label: "Attention",
      icon: AlertTriangle,
      className: "bg-warning/10 text-warning border-warning/20",
    },
    critical: {
      label: "Critical",
      icon: AlertCircle,
      className: "bg-danger/10 text-danger border-danger/20",
    },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={config.className} data-testid={`badge-status-${status}`}>
      {showIcon && <Icon className="h-3 w-3 mr-1" />}
      {config.label}
    </Badge>
  );
}
