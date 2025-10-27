import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Activity, AlertTriangle } from "lucide-react";
import type { EnterpriseSummary as EnterpriseSummaryType } from "@shared/schema";

export default function ExecutiveSummary() {
  const { data: summary, isLoading } = useQuery<EnterpriseSummaryType>({
    queryKey: ["/api/enterprise/summary"],
  });

  if (isLoading || !summary) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Concert Golf Corporate Operations
            </h1>
            <p className="text-sm text-muted-foreground">Loading...</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6 h-40" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-dashboard-title">
            Concert Golf Corporate Operations
          </h1>
          <p className="text-sm text-muted-foreground">
            {summary.totalLocations} Locations • Live Dashboard • {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' })} EST
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card data-testid="card-enterprise-totals">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Enterprise Totals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Employees</span>
              <span className="font-semibold tabular-nums">{summary.totalEmployees.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Labor Cost</span>
              <span className="font-semibold tabular-nums">{summary.totalLaborCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Locations Optimal</span>
              <span className="font-semibold tabular-nums">{summary.locationsOptimal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Need Attention</span>
              <span className="font-semibold tabular-nums text-warning">{summary.locationsAttention}</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-network-status">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Network Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Locations Online</span>
              <span className="font-semibold tabular-nums">{summary.locationsOnline}/{summary.totalLocations}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Uptime</span>
              <span className="font-semibold tabular-nums">{summary.uptime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sync Status</span>
              <span className="font-semibold">Real-time</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Oasis Integration</span>
              <span className="font-semibold text-success">Connected</span>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-critical-alerts">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Overtime Warnings</span>
              <span className="font-semibold tabular-nums text-warning">{summary.overtimeWarnings}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Policy Violations</span>
              <span className="font-semibold tabular-nums text-danger">{summary.policyViolations}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Attendance Issues</span>
              <span className="font-semibold tabular-nums text-warning">{summary.attendanceIssues}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Maintenance</span>
              <span className="font-semibold tabular-nums">{summary.maintenanceAlerts}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
