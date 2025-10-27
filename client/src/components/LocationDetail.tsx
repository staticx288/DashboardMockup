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
  Clock,
} from "lucide-react";

interface LocationDetailProps {
  locationId: string;
  onClose?: () => void;
}

export default function LocationDetail({ locationId, onClose }: LocationDetailProps) {
  //todo: remove mock functionality
  const locationData = {
    "CGC-003": {
      name: "Riverside Club",
      status: "warning" as const,
      activeStaff: "34/38",
      laborBudget: "$5,847 / $6,200",
      efficiency: "87.5%",
      overtimeRisk: 5,
      breakCompliance: "92%",
      nextPayroll: "$18,250",
      departments: [
        { name: "Golf Operations", active: 18 },
        { name: "Restaurant", active: 12 },
        { name: "Pro Shop", active: 4 },
      ],
      alerts: [
        {
          severity: "critical" as const,
          employee: "Jessica Martinez",
          issue: "missed mandatory break (kitchen)",
        },
        {
          severity: "warning" as const,
          employee: "David Park",
          issue: "overtime projection 8.2hrs (kitchen)",
        },
        {
          severity: "warning" as const,
          employee: "Lisa Thompson",
          issue: "late return from break +15min (server)",
        },
      ],
      manager: "Sarah Johnson",
    },
  };

  const data = locationData[locationId as keyof typeof locationData] || {
    name: "Location Details",
    status: "optimal" as const,
    activeStaff: "N/A",
    laborBudget: "N/A",
    efficiency: "N/A",
    overtimeRisk: 0,
    breakCompliance: "N/A",
    nextPayroll: "N/A",
    departments: [],
    alerts: [],
    manager: "N/A",
  };

  return (
    <Card className="w-full" data-testid={`card-location-detail-${locationId}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <CardTitle className="text-lg font-semibold">
                {locationId} - {data.name}
              </CardTitle>
              <StatusBadge status={data.status} />
            </div>
            <p className="text-sm text-muted-foreground">Manager: {data.manager}</p>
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
            <p className="text-lg font-bold tabular-nums">{data.activeStaff}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Labor Budget</p>
            <p className="text-lg font-bold tabular-nums">{data.laborBudget.split(' / ')[0]}</p>
            <p className="text-xs text-muted-foreground">of {data.laborBudget.split(' / ')[1]}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Efficiency</p>
            <p className="text-lg font-bold tabular-nums">{data.efficiency}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Overtime Risk</p>
            <p className="text-lg font-bold tabular-nums text-warning">{data.overtimeRisk} employees</p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.departments.map((dept, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{dept.name}</span>
                <span className="font-semibold tabular-nums">{dept.active} active</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {data.alerts.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Active Alerts ({data.alerts.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.alerts.map((alert, idx) => (
                <div
                  key={idx}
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
