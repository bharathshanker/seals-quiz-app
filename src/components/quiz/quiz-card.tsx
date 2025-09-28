"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GradientButton } from "@/components/ui/gradient-button";
import { Clock, Users, Trophy, Star } from "lucide-react";

interface QuizCardProps {
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  duration: number;
  participants: number;
  rating: number;
  points: number;
  onStart: () => void;
  onSupermanTransition?: () => void; // For triggering Superman animation
}

const difficultyColors = {
  easy: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  hard: "bg-red-100 text-red-800 border-red-200"
};

export function QuizCard({
  title,
  description,
  difficulty,
  duration,
  participants,
  rating,
  points,
  onStart,
  onSupermanTransition
}: QuizCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group cursor-pointer overflow-hidden border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <Badge
              className={`${difficultyColors[difficulty]} border`}
              variant="secondary"
            >
              {difficulty.toUpperCase()}
            </Badge>
          </div>
          <CardDescription className="text-sm text-muted-foreground">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{duration} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{participants.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="font-semibold text-primary">
                {points.toLocaleString()} pts
              </span>
            </div>

            <GradientButton
              onClick={() => {
                onSupermanTransition?.();
                setTimeout(onStart, 600); // Delay to let Superman animation start
              }}
              gradient="from-orange-500 to-red-600"
              size="sm"
            >
              Accept Challenge
            </GradientButton>
          </div>
        </CardContent>

        {/* Animated background effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-red-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </Card>
    </motion.div>
  );
}
