import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "./StatusBadge";
import { MapPin } from "lucide-react";

interface RegionalCardProps {
  region: string;
  locationCount: number;
  status: "optimal" | "warning" | "critical";
  laborCost: string;
  budgetPercent: number;
  staffCount: number;
  alerts: string;
  onClick?: () => void;
}

export default function RegionalCard({
  region,
  locationCount,
  status,
  laborCost,
  budgetPercent,
  staffCount,
  alerts,
  onClick,
}: RegionalCardProps) {
  return (
    <Card
      className="hover-elevate cursor-pointer"
      onClick={() => {
        console.log(`Viewing ${region} region details`);
        onClick?.();
      }}
      data-testid={`card-region-${region.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base font-medium">{region}</CardTitle>
          </div>
          <StatusBadge status={status} showIcon={false} />
        </div>
        <p className="text-xs text-muted-foreground">{locationCount} locations</p>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Labor Cost</span>
          <span className="font-semibold tabular-nums">{laborCost}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Budget Used</span>
          <span className="font-semibold tabular-nums">{budgetPercent}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Active Staff</span>
          <span className="font-semibold tabular-nums">{staffCount}</span>
        </div>
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">{alerts}</p>
        </div>
      </CardContent>
    </Card>
  );
}
