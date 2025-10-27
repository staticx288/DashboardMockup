import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Star } from "lucide-react";

interface Performer {
  id: string;
  name: string;
  score: number;
  rank: number;
}

export default function TopPerformers() {
  //todo: remove mock functionality
  const performers: Performer[] = [
    { id: "CGC-007", name: "Desert Oaks", score: 97.8, rank: 1 },
    { id: "CGC-015", name: "Lakeside", score: 96.2, rank: 2 },
    { id: "CGC-022", name: "Pine Valley", score: 95.7, rank: 3 },
    { id: "CGC-031", name: "Ocean View", score: 95.1, rank: 4 },
    { id: "CGC-005", name: "Forest Hills", score: 94.8, rank: 5 },
  ];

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
