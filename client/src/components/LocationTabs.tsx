import { useState } from "react";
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
import { Badge } from "@/components/ui/badge";

interface Location {
  id: string;
  name: string;
  status: "optimal" | "warning" | "critical";
}

interface LocationTabsProps {
  onLocationSelect?: (locationId: string) => void;
}

export default function LocationTabs({ onLocationSelect }: LocationTabsProps) {
  //todo: remove mock functionality
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const locations: Location[] = [
    { id: "CGC-001", name: "Pebble Beach", status: "optimal" },
    { id: "CGC-002", name: "Oakmont", status: "optimal" },
    { id: "CGC-003", name: "Riverside Club", status: "warning" },
    { id: "CGC-004", name: "Pine Valley", status: "optimal" },
    { id: "CGC-005", name: "Forest Hills", status: "optimal" },
    { id: "CGC-006", name: "Augusta", status: "optimal" },
    { id: "CGC-007", name: "Desert Oaks", status: "optimal" },
    { id: "CGC-008", name: "Cypress Point", status: "optimal" },
    { id: "CGC-009", name: "Merion", status: "optimal" },
    { id: "CGC-010", name: "Mountain View", status: "warning" },
    { id: "CGC-011", name: "Winged Foot", status: "optimal" },
    { id: "CGC-012", name: "Shinnecock", status: "optimal" },
    { id: "CGC-013", name: "Bethpage", status: "optimal" },
    { id: "CGC-014", name: "Torrey Pines", status: "optimal" },
    { id: "CGC-015", name: "Lakeside", status: "optimal" },
  ];

  const filteredLocations = locations.filter((loc) => {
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

  return (
    <Card data-testid="card-location-tabs">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle className="text-base font-medium">Location Selector</CardTitle>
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
