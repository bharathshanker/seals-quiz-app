"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/animated/progress-ring";
import { AnimatedCounter } from "@/components/animated/animated-counter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Trophy,
  Medal,
  Award,
  TrendingUp,
  Users,
  Calendar,
  Crown,
  Flame,
  Star,
  ChevronUp,
  ChevronDown,
  Minus
} from "lucide-react";

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  score: number;
  quizzesCompleted: number;
  streak: number;
  rank: number;
  change: number; // -1 down, 0 same, 1 up
  team: string;
  level: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "SC",
    score: 15420,
    quizzesCompleted: 89,
    streak: 15,
    rank: 1,
    change: 0,
    team: "Frontend",
    level: 12
  },
  {
    id: "2",
    name: "Alex Rodriguez",
    avatar: "AR",
    score: 14850,
    quizzesCompleted: 76,
    streak: 8,
    rank: 2,
    change: 1,
    team: "Backend",
    level: 11
  },
  {
    id: "3",
    name: "Emily Johnson",
    avatar: "EJ",
    score: 13900,
    quizzesCompleted: 71,
    streak: 22,
    rank: 3,
    change: -1,
    team: "Design",
    level: 10
  },
  {
    id: "4",
    name: "Michael Kim",
    avatar: "MK",
    score: 12800,
    quizzesCompleted: 65,
    streak: 5,
    rank: 4,
    change: 1,
    team: "Backend",
    level: 9
  },
  {
    id: "5",
    name: "Jessica Liu",
    avatar: "JL",
    score: 12150,
    quizzesCompleted: 62,
    streak: 12,
    rank: 5,
    change: -1,
    team: "Frontend",
    level: 9
  },
  {
    id: "6",
    name: "David Park",
    avatar: "DP",
    score: 11500,
    quizzesCompleted: 58,
    streak: 3,
    rank: 6,
    change: 0,
    team: "DevOps",
    level: 8
  },
  {
    id: "7",
    name: "Lisa Wang",
    avatar: "LW",
    score: 10800,
    quizzesCompleted: 54,
    streak: 18,
    rank: 7,
    change: 2,
    team: "QA",
    level: 8
  },
  {
    id: "8",
    name: "James Wilson",
    avatar: "JW",
    score: 10200,
    quizzesCompleted: 51,
    streak: 7,
    rank: 8,
    change: -1,
    team: "Backend",
    level: 7
  }
];

const teamStats = [
  { name: "Frontend", score: 45600, members: 12, avgScore: 3800 },
  { name: "Backend", score: 52300, members: 15, avgScore: 3487 },
  { name: "Design", score: 28900, members: 8, avgScore: 3613 },
  { name: "DevOps", score: 19800, members: 6, avgScore: 3300 },
  { name: "QA", score: 16200, members: 5, avgScore: 3240 },
];

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState("weekly");
  const [view, setView] = useState("individual");
  const [animatedScores, setAnimatedScores] = useState<Record<string, number>>({});
  const [currentUser] = useState({ id: "2", name: "Alex Rodriguez", score: 14850 });

  // Simulate live score updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedScores(prev => {
        const newScores: Record<string, number> = {};
        mockLeaderboard.forEach(entry => {
          // Simulate small score increases
          const variation = Math.floor(Math.random() * 10) - 5;
          newScores[entry.id] = Math.max(0, (prev[entry.id] || entry.score) + variation);
        });
        return newScores;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankChangeIcon = (change: number) => {
    if (change > 0) return <ChevronUp className="w-4 h-4 text-green-500" />;
    if (change < 0) return <ChevronDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getStreakIcon = (streak: number) => {
    if (streak >= 20) return <Flame className="w-5 h-5 text-red-500" />;
    if (streak >= 10) return <Flame className="w-5 h-5 text-orange-500" />;
    if (streak >= 5) return <Flame className="w-5 h-5 text-yellow-500" />;
    return <Flame className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                🏆 Leaderboard
              </h1>
              <p className="text-muted-foreground mt-1">
                Compete with your colleagues and climb the ranks
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="all-time">All Time</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <GradientButton
                  variant={view === "individual" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setView("individual")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Individual
                </GradientButton>
                <GradientButton
                  variant={view === "teams" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setView("teams")}
                >
                  <Trophy className="w-4 h-4 mr-2" />
                  Teams
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {view === "individual" ? (
          <>
            {/* Top 3 Podium */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {mockLeaderboard.slice(0, 3).map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative ${
                    index === 0
                      ? "md:order-2"
                      : index === 1
                      ? "md:order-1"
                      : "md:order-3"
                  }`}
                >
                  <div className={`bg-card border border-border/50 rounded-xl p-6 text-center ${
                    index === 0 ? "ring-2 ring-yellow-500" : ""
                  }`}>
                    <div className="flex justify-center mb-4">
                      {getRankIcon(entry.rank)}
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                      {entry.avatar}
                    </div>
                    <h3 className="text-lg font-bold mb-1">{entry.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{entry.team}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <AnimatedCounter
                          value={animatedScores[entry.id] || entry.score}
                          className="text-2xl font-bold text-primary"
                        />
                      </div>
                      <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                        <span>{entry.quizzesCompleted} quizzes</span>
                        <div className="flex items-center gap-1">
                          {getStreakIcon(entry.streak)}
                          <span>{entry.streak} streak</span>
                        </div>
                      </div>
                    </div>
                    {entry.id === currentUser.id && (
                      <Badge className="mt-3 bg-primary">You</Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Full Leaderboard */}
            <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <h2 className="text-xl font-bold">Full Rankings</h2>
              </div>
              <div className="divide-y divide-border/50">
                {mockLeaderboard.slice(3).map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12">
                          {getRankIcon(entry.rank)}
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {entry.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold">{entry.name}</h3>
                          <p className="text-sm text-muted-foreground">{entry.team}</p>
                        </div>
                        {entry.id === currentUser.id && (
                          <Badge variant="secondary">You</Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          {getRankChangeIcon(entry.change)}
                          <span className={
                            entry.change > 0
                              ? "text-green-500"
                              : entry.change < 0
                              ? "text-red-500"
                              : "text-muted-foreground"
                          }>
                            {Math.abs(entry.change)}
                          </span>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <AnimatedCounter
                              value={animatedScores[entry.id] || entry.score}
                              className="font-bold text-primary"
                            />
                          </div>
                          <div className="text-muted-foreground">
                            Level {entry.level} • {entry.quizzesCompleted} quizzes
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          {getStreakIcon(entry.streak)}
                          <span className="font-medium">{entry.streak}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Team Leaderboard */
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamStats.map((team, index) => (
                <motion.div
                  key={team.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border/50 rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold">{team.name}</h3>
                    <Badge variant="outline">Team</Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Score</span>
                      <AnimatedCounter value={team.score} className="font-bold text-primary" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Members</span>
                      <span className="font-medium">{team.members}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Avg Score</span>
                      <span className="font-medium">{team.avgScore.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <ProgressRing progress={75} size={60} className="text-primary mx-auto">
                      <span className="text-sm font-bold">#{index + 1}</span>
                    </ProgressRing>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Team Performance</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    <AnimatedCounter value={156800} />
                  </div>
                  <p className="text-sm text-muted-foreground">Total Team Points</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    <AnimatedCounter value={46} />
                  </div>
                  <p className="text-sm text-muted-foreground">Active Members</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    <AnimatedCounter value={3404} />
                  </div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
