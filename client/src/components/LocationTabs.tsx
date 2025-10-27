import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, ChevronDown } from "lucide-react";
import type { Location } from "@shared/schema";

interface LocationTabsProps {
  onLocationSelect?: (locationId: string) => void;
}

export default function LocationTabs({ onLocationSelect }: LocationTabsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const { data: allLocations = [], isLoading } = useQuery<Location[]>({
    queryKey: ["/api/locations"],
  });

  const filteredLocations = allLocations.filter((loc) => {
    const matchesSearch = loc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || loc.status === filter;
    return matchesSearch && matchesFilter;
  });

  const displayedLocations = showAll ? filteredLocations : filteredLocations.slice(0, 14);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal":
        return "bg-success";
      case "warning":
        return "bg-warning";
      case "critical":
        return "bg-danger";
      default:
        return "bg-muted";
    }
  };

  if (isLoading) {
    return (
      <Card data-testid="card-location-tabs">
        <CardHeader>
          <CardTitle className="text-base font-medium">Location Selector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse h-24 bg-muted rounded-md" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-location-tabs">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle className="text-base font-medium">Location Selector ({allLocations.length} total)</CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search locations..."
                className="pl-8 w-48"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-location-search"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-32" data-testid="select-filter">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="optimal">Optimal</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {displayedLocations.map((location) => (
            <Button
              key={location.id}
              variant="outline"
              size="sm"
              className="hover-elevate gap-2"
              onClick={() => {
                console.log(`Selected location: ${location.id}`);
                onLocationSelect?.(location.id);
              }}
              data-testid={`button-location-${location.id}`}
            >
              <div className={`h-2 w-2 rounded-full ${getStatusColor(location.status)}`} />
              {location.id}
            </Button>
          ))}
          {filteredLocations.length > 14 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAll(!showAll)}
              data-testid="button-show-more"
            >
              {showAll ? "Show Less" : `Show More (${filteredLocations.length - 14})`}
              <ChevronDown className={`ml-1 h-3 w-3 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
