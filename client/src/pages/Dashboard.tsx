import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import RegionalCard from "@/components/RegionalCard";
import LocationTabs from "@/components/LocationTabs";
import PriorityAlerts from "@/components/PriorityAlerts";
import TopPerformers from "@/components/TopPerformers";
import LocationDetail from "@/components/LocationDetail";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>

        <ExecutiveSummary />

        <Tabs defaultValue="overview" className="w-full" data-testid="tabs-dashboard">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="overview" data-testid="tab-overview">
              Overview
            </TabsTrigger>
            <TabsTrigger value="regions" data-testid="tab-regions">
              Regions
            </TabsTrigger>
            <TabsTrigger value="locations" data-testid="tab-locations">
              Locations
            </TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <RegionalCard
                region="Northeast"
                locationCount={12}
                status="optimal"
                laborCost="$54,200"
                budgetPercent={92}
                staffCount={364}
                alerts="3 overtime risks"
              />
              <RegionalCard
                region="Southeast"
                locationCount={10}
                status="warning"
                laborCost="$48,750"
                budgetPercent={96}
                staffCount={298}
                alerts="1 violation, 1 tardiness"
              />
              <RegionalCard
                region="Midwest"
                locationCount={8}
                status="optimal"
                laborCost="$38,900"
                budgetPercent={89}
                staffCount={267}
                alerts="2 equipment checks"
              />
              <RegionalCard
                region="West Coast"
                locationCount={10}
                status="optimal"
                laborCost="$45,500"
                budgetPercent={91}
                staffCount={318}
                alerts="1 maintenance scheduled"
              />
            </div>

            <PriorityAlerts />
            <TopPerformers />
          </TabsContent>

          <TabsContent value="regions" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <RegionalCard
                region="Northeast"
                locationCount={12}
                status="optimal"
                laborCost="$54,200"
                budgetPercent={92}
                staffCount={364}
                alerts="3 overtime risks"
              />
              <RegionalCard
                region="Southeast"
                locationCount={10}
                status="warning"
                laborCost="$48,750"
                budgetPercent={96}
                staffCount={298}
                alerts="1 violation, 1 tardiness"
              />
              <RegionalCard
                region="Midwest"
                locationCount={8}
                status="optimal"
                laborCost="$38,900"
                budgetPercent={89}
                staffCount={267}
                alerts="2 equipment checks"
              />
              <RegionalCard
                region="West Coast"
                locationCount={10}
                status="optimal"
                laborCost="$45,500"
                budgetPercent={91}
                staffCount={318}
                alerts="1 maintenance scheduled"
              />
            </div>
          </TabsContent>

          <TabsContent value="locations" className="space-y-4 mt-6">
            <LocationTabs onLocationSelect={setSelectedLocation} />
            {selectedLocation && (
              <LocationDetail
                locationId={selectedLocation}
                onClose={() => setSelectedLocation(null)}
              />
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4 mt-6">
            <AnalyticsPanel />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
