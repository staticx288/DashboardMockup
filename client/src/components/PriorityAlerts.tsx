import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Phone, FileText } from "lucide-react";

interface Alert {
  id: string;
  locationId: string;
  locationName: string;
  severity: "critical" | "warning";
  issues: string[];
  manager: string;
}

export default function PriorityAlerts() {
  const { data: alerts = [], isLoading } = useQuery<Alert[]>({
    queryKey: ["/api/alerts/priority"],
  });

  if (isLoading) {
    return (
      <Card data-testid="card-priority-alerts">
        <CardHeader>
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Immediate Attention Required
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse h-32 bg-muted rounded-md" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-priority-alerts">
      <CardHeader>
        <CardTitle className="text-base font-medium flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          Immediate Attention Required ({alerts.length} locations)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts.map((alert) => (
            <Card
              key={alert.id}
              className={`border-l-4 ${
                alert.severity === "critical"
                  ? "border-l-danger"
                  : "border-l-warning"
              }`}
              data-testid={`card-alert-${alert.locationId}`}
            >
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          alert.severity === "critical" ? "bg-danger" : "bg-warning"
                        }`}
                      />
                      <span className="font-semibold text-sm">
                        {alert.locationId} - {alert.locationName}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {alert.issues.map((issue, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        • {issue}
                      </p>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Manager: <span className="text-foreground">{alert.manager}</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => console.log(`Viewing details for ${alert.locationId}`)}
                      data-testid={`button-view-details-${alert.locationId}`}
                    >
                      <FileText className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => console.log(`Calling manager: ${alert.manager}`)}
                      data-testid={`button-call-manager-${alert.locationId}`}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
