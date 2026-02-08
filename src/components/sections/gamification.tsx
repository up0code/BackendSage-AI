import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trophy, Star, Medal } from "lucide-react";
import { badges, leaderboard } from "@/lib/data";

export function Gamification() {
  return (
    <section id="leaderboard" className="scroll-mt-16">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="flex items-center gap-3">
              <Trophy className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Gamification</h2>
            </CardTitle>
            <div className="flex items-center gap-4 rounded-lg bg-muted px-4 py-2">
                <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="font-semibold">1,250 XP</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Medal className="h-5 w-5 text-orange-500" />
                    <span className="font-semibold">Rank #42</span>
                </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <h3 className="text-2xl font-semibold mb-4">Your Badges</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mb-8">
                {badges.map((badge) => (
                    <div key={badge.id} className="flex flex-col items-center text-center p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                        <badge.icon className="h-10 w-10 text-yellow-500 mb-2"/>
                        <p className="text-sm font-medium">{badge.title}</p>
                    </div>
                ))}
            </div>
             <h3 className="text-2xl font-semibold mb-4">Top Learners</h3>
            <div className="rounded-lg border">
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[80px]">Rank</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-right">XP</TableHead>
                        <TableHead className="text-right">Badges</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leaderboard.map((user) => (
                        <TableRow key={user.rank}>
                            <TableCell className="font-medium">#{user.rank}</TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell className="text-right">{user.xp.toLocaleString()} XP</TableCell>
                            <TableCell className="text-right">{user.badges}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
      </Card>
    </section>
  );
}
