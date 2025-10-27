import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Star } from "lucide-react";
import type { TopPerformer } from "@shared/schema";

export default function TopPerformers() {
  const { data: performers = [], isLoading } = useQuery<TopPerformer[]>({
    queryKey: ["/api/analytics/top-performers"],
  });

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-4 w-4 text-warning" />;
      case 2:
        return <Medal className="h-4 w-4 text-muted-foreground" />;
      case 3:
        return <Medal className="h-4 w-4 text-warning/60" />;
      case 4:
        return <Award className="h-4 w-4 text-primary" />;
      default:
        return <Star className="h-4 w-4 text-primary" />;
    }
  };

  if (isLoading) {
    return (
      <Card data-testid="card-top-performers">
        <CardHeader>
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            Outstanding Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse h-24 bg-muted rounded-md" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-top-performers">
      <CardHeader>
        <CardTitle className="text-base font-medium flex items-center gap-2">
          <Trophy className="h-4 w-4" />
          Outstanding Performance (Top 5 locations today)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {performers.map((performer) => (
            <Card
              key={performer.id}
              className="hover-elevate cursor-pointer"
              onClick={() => console.log(`Viewing ${performer.id} details`)}
              data-testid={`card-performer-${performer.id}`}
            >
              <CardContent className="p-3">
                <div className="flex items-center gap-2 mb-2">
                  {getRankIcon(performer.rank)}
                  <span className="font-semibold text-sm">{performer.id}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{performer.name}</p>
                <p className="text-lg font-bold tabular-nums text-success">
                  {performer.score}%
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
