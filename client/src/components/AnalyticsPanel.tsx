import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target, Lightbulb } from "lucide-react";

export default function AnalyticsPanel() {
  //todo: remove mock functionality
  return (
    <div className="space-y-4">
      <Card data-testid="card-enterprise-metrics">
        <CardHeader>
          <CardTitle className="text-base font-medium">
            Enterprise-Wide Performance Metrics (40 Locations)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Most Efficient Region</span>
            <span className="font-semibold">West Coast (94.7% avg)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Highest Labor Investment</span>
            <span className="font-semibold">Northeast ($54,200 daily)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Most Overtime Risk</span>
            <span className="font-semibold">Southeast (23 employees)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Best Compliance</span>
            <span className="font-semibold">Midwest (98.7% adherence)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Fastest Growing</span>
            <span className="font-semibold">CGC-025 Mountain Resort (+12% MoM)</span>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-trends">
        <CardHeader>
          <CardTitle className="text-base font-medium">
            Enterprise Trends & Projections
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Total Labor Investment</p>
              <p className="text-xs text-muted-foreground">
                +4.1% vs last week ($187K → $195K projected)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingDown className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">System-wide Overtime</p>
              <p className="text-xs text-muted-foreground">
                -12% vs last month (scheduling AI working)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Target className="h-4 w-4 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Average Staff Utilization</p>
              <p className="text-xs text-muted-foreground">
                92.8% (enterprise target: 90-95%)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingDown className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Policy Violations</p>
              <p className="text-xs text-muted-foreground">
                73% reduction since PulseTime deployment
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingUp className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Employee Satisfaction</p>
              <p className="text-xs text-muted-foreground">
                +18% (automated fair scheduling)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="card-ai-insights">
        <CardHeader>
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            Automated Intelligence Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="p-3 bg-primary/10 border border-primary/20 rounded-md">
            <p className="text-sm font-medium text-primary mb-1">Recommended Action</p>
            <p className="text-xs text-muted-foreground">
              Transfer 3 staff from CGC-007 to CGC-003 (busy day prediction)
            </p>
          </div>
          <div className="p-3 bg-muted/50 border border-border rounded-md">
            <p className="text-sm font-medium mb-1">Cost Optimization</p>
            <p className="text-xs text-muted-foreground">
              Scheduling adjustments could save $12,400 this week
            </p>
          </div>
          <div className="p-3 bg-muted/50 border border-border rounded-md">
            <p className="text-sm font-medium mb-1">Training Opportunity</p>
            <p className="text-xs text-muted-foreground">
              5 locations ready for cross-training programs
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
