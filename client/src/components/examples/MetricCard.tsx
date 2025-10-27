import MetricCard from "../MetricCard";
import { Users, DollarSign, Building2, TrendingUp } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <MetricCard
        icon={Users}
        label="Total Employees"
        value="1,247"
        subtext="Across all locations"
      />
      <MetricCard
        icon={DollarSign}
        label="Labor Cost"
        value="$187,350"
        trend="up"
        trendValue="+4.1%"
      />
      <MetricCard
        icon={Building2}
        label="Active Locations"
        value="40/40"
        subtext="99.2% uptime"
      />
      <MetricCard
        icon={TrendingUp}
        label="Efficiency"
        value="92.8%"
        trend="up"
        trendValue="+2.3%"
      />
    </div>
  );
}
