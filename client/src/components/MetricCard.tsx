import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  subtext?: string;
  trend?: "up" | "down";
  trendValue?: string;
}

export default function MetricCard({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  trendValue,
}: MetricCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-1">{label}</p>
            <p className="text-2xl font-bold tabular-nums" data-testid={`text-metric-value`}>{value}</p>
            {subtext && (
              <p className="text-xs text-muted-foreground mt-1">{subtext}</p>
            )}
            {trend && trendValue && (
              <p
                className={`text-xs mt-2 ${
                  trend === "up" ? "text-success" : "text-danger"
                }`}
              >
                {trend === "up" ? "↗" : "↘"} {trendValue}
              </p>
            )}
          </div>
          <div className="ml-2">
            <div className="p-2 rounded-md bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
