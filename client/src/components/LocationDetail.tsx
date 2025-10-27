import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StatusBadge from "./StatusBadge";
import {
  Phone,
  Mail,
  Users,
  FileText,
  Calendar,
  Settings,
  X,
  AlertCircle,
} from "lucide-react";
import type { Location, Department, Alert } from "@shared/schema";

interface LocationDetailProps {
  locationId: string;
  onClose?: () => void;
}

export default function LocationDetail({ locationId, onClose }: LocationDetailProps) {
  const { data: location, isLoading: locationLoading } = useQuery<Location>({
    queryKey: ["/api/locations", locationId],
  });

  const { data: departments = [], isLoading: deptsLoading } = useQuery<Department[]>({
    queryKey: ["/api/locations", locationId, "departments"],
  });

  const { data: alerts = [], isLoading: alertsLoading } = useQuery<Alert[]>({
    queryKey: ["/api/locations", locationId, "alerts"],
  });

  if (locationLoading || !location) {
    return (
      <Card className="w-full" data-testid={`card-location-detail-${locationId}`}>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded-md w-1/3" />
            <div className="h-32 bg-muted rounded-md" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const status = location.status as "optimal" | "warning" | "critical";

  return (
    <Card className="w-full" data-testid={`card-location-detail-${locationId}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <CardTitle className="text-lg font-semibold">
                {locationId} - {location.name}
              </CardTitle>
              <StatusBadge status={status} />
            </div>
            <p className="text-sm text-muted-foreground">Manager: {location.manager}</p>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-detail"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Active Staff</p>
            <p className="text-lg font-bold tabular-nums">{location.activeStaff}/{location.scheduledStaff}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Labor Budget</p>
            <p className="text-lg font-bold tabular-nums">${parseFloat(location.laborCost).toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">of ${parseFloat(location.laborBudget).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Efficiency</p>
            <p className="text-lg font-bold tabular-nums">{location.efficiency}%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Overtime Risk</p>
            <p className="text-lg font-bold tabular-nums text-warning">{location.overtimeRisk} employees</p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {deptsLoading ? (
              <div className="animate-pulse h-16 bg-muted rounded-md" />
            ) : (
              departments.map((dept) => (
                <div key={dept.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{dept.name}</span>
                  <span className="font-semibold tabular-nums">{dept.activeStaff} active</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {alerts.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Active Alerts ({alerts.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-2 p-2 rounded-md ${
                    alert.severity === "critical"
                      ? "bg-danger/10 border border-danger/20"
                      : "bg-warning/10 border border-warning/20"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full mt-1.5 ${
                      alert.severity === "critical" ? "bg-danger" : "bg-warning"
                    }`}
                  />
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{alert.employee}</p>
                    <p className="text-muted-foreground text-xs">{alert.issue}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div>
          <p className="text-xs font-medium text-muted-foreground mb-3">Quick Actions</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("Call manager")}
              data-testid="button-action-call"
            >
              <Phone className="h-3 w-3 mr-1" />
              Call Manager
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("Send alert")}
              data-testid="button-action-email"
            >
              <Mail className="h-3 w-3 mr-1" />
              Send Alert
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("View all staff")}
              data-testid="button-action-staff"
            >
              <Users className="h-3 w-3 mr-1" />
              All Staff
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("Today's report")}
              data-testid="button-action-report"
            >
              <FileText className="h-3 w-3 mr-1" />
              Report
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("Schedule adjustment")}
              data-testid="button-action-schedule"
            >
              <Calendar className="h-3 w-3 mr-1" />
              Schedule
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log("Settings")}
              data-testid="button-action-settings"
            >
              <Settings className="h-3 w-3 mr-1" />
              Settings
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
