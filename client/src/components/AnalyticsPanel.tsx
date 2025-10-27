import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target, Lightbulb } from "lucide-react";
import type { AnalyticsMetrics } from "@shared/schema";

export default function AnalyticsPanel() {
  const { data: metrics, isLoading } = useQuery<AnalyticsMetrics>({
    queryKey: ["/api/analytics/metrics"],
  });

  if (isLoading || !metrics) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6 h-48" />
          </Card>
        ))}
      </div>
    );
  }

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
            <span className="font-semibold">{metrics.mostEfficientRegion.name} ({metrics.mostEfficientRegion.efficiency})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Highest Labor Investment</span>
            <span className="font-semibold">{metrics.highestLaborInvestment.name} ({metrics.highestLaborInvestment.amount})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Most Overtime Risk</span>
            <span className="font-semibold">{metrics.mostOvertimeRisk.name} ({metrics.mostOvertimeRisk.employees} employees)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Best Compliance</span>
            <span className="font-semibold">{metrics.bestCompliance.name} ({metrics.bestCompliance.percentage})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Fastest Growing</span>
            <span className="font-semibold">{metrics.fastestGrowing.name} ({metrics.fastestGrowing.growth})</span>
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
                {metrics.trends.laborInvestment.change} ({metrics.trends.laborInvestment.projection})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingDown className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">System-wide Overtime</p>
              <p className="text-xs text-muted-foreground">
                {metrics.trends.overtime.change} ({metrics.trends.overtime.note})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Target className="h-4 w-4 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Average Staff Utilization</p>
              <p className="text-xs text-muted-foreground">
                {metrics.trends.staffUtilization.current} ({metrics.trends.staffUtilization.target})
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingDown className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Policy Violations</p>
              <p className="text-xs text-muted-foreground">
                {metrics.trends.policyViolations.reduction}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingUp className="h-4 w-4 text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Employee Satisfaction</p>
              <p className="text-xs text-muted-foreground">
                {metrics.trends.employeeSatisfaction.increase}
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
              {metrics.insights.recommendation}
            </p>
          </div>
          <div className="p-3 bg-muted/50 border border-border rounded-md">
            <p className="text-sm font-medium mb-1">Cost Optimization</p>
            <p className="text-xs text-muted-foreground">
              {metrics.insights.costOptimization}
            </p>
          </div>
          <div className="p-3 bg-muted/50 border border-border rounded-md">
            <p className="text-sm font-medium mb-1">Training Opportunity</p>
            <p className="text-xs text-muted-foreground">
              {metrics.insights.trainingOpportunity}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
