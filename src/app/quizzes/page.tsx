"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QuizCard } from "@/components/quiz/quiz-card";
import { SupermanTransition } from "@/components/transitions/superman-transition";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { GradientButton } from "@/components/ui/gradient-button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Grid, List, TrendingUp, Clock, Users } from "lucide-react";

const mockQuizzes = [
  {
    id: "1",
    title: "React Fundamentals",
    description: "Master the core concepts of React including hooks, components, and state management.",
    difficulty: "medium" as const,
    duration: 15,
    participants: 1250,
    rating: 4.8,
    points: 250,
    category: "Frontend",
    tags: ["React", "JavaScript", "Hooks"]
  },
  {
    id: "2",
    title: "Advanced TypeScript",
    description: "Deep dive into advanced TypeScript features and best practices.",
    difficulty: "hard" as const,
    duration: 25,
    participants: 890,
    rating: 4.9,
    points: 350,
    category: "Backend",
    tags: ["TypeScript", "Advanced", "Types"]
  },
  {
    id: "3",
    title: "CSS Grid & Flexbox",
    description: "Learn modern CSS layout techniques that will transform your designs.",
    difficulty: "easy" as const,
    duration: 10,
    participants: 2100,
    rating: 4.7,
    points: 150,
    category: "Design",
    tags: ["CSS", "Layout", "Responsive"]
  },
  {
    id: "4",
    title: "Node.js API Design",
    description: "Build scalable REST APIs with Node.js and Express.",
    difficulty: "medium" as const,
    duration: 20,
    participants: 1450,
    rating: 4.6,
    points: 300,
    category: "Backend",
    tags: ["Node.js", "API", "Express"]
  },
  {
    id: "5",
    title: "Database Design Patterns",
    description: "Essential patterns for designing efficient and scalable databases.",
    difficulty: "hard" as const,
    duration: 30,
    participants: 680,
    rating: 4.9,
    points: 400,
    category: "Database",
    tags: ["SQL", "Patterns", "Architecture"]
  },
  {
    id: "6",
    title: "UI/UX Best Practices",
    description: "Learn the principles of great user interface and experience design.",
    difficulty: "medium" as const,
    duration: 18,
    participants: 1750,
    rating: 4.8,
    points: 275,
    category: "Design",
    tags: ["UI", "UX", "Design"]
  }
];

const categories = ["All", "Frontend", "Backend", "Design", "Database"];
const difficulties = ["All", "Easy", "Medium", "Hard"];

export default function QuizzesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showSupermanTransition, setShowSupermanTransition] = useState(false);
  const router = useRouter();

  const filteredQuizzes = mockQuizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || quiz.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === "All" || quiz.difficulty === selectedDifficulty.toLowerCase();

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const sortedQuizzes = [...filteredQuizzes].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.participants - a.participants;
      case "rating":
        return b.rating - a.rating;
      case "duration":
        return a.duration - b.duration;
      case "points":
        return b.points - a.points;
      default:
        return 0;
    }
  });

  const handleSupermanTransition = () => {
    setShowSupermanTransition(true);
  };

  const handleSupermanComplete = () => {
    setShowSupermanTransition(false);
    // Navigation will happen after the transition
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Available Quizzes
              </h1>
              <p className="text-muted-foreground mt-1">
                Challenge yourself and earn points to climb the leaderboard
              </p>
            </div>
            <div className="flex items-center gap-2">
              <GradientButton
                variant="outline"
                size="sm"
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              >
                {viewMode === "grid" ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
              </GradientButton>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search quizzes, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map(difficulty => (
                    <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="duration">Quickest</SelectItem>
                  <SelectItem value="points">Most Points</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Showing {sortedQuizzes.length} of {mockQuizzes.length} quizzes
          </span>
          {filteredQuizzes.length !== sortedQuizzes.length && (
            <Badge variant="secondary">
              Filtered by: {selectedCategory !== "All" && `Category: ${selectedCategory}, `}
              {selectedDifficulty !== "All" && `Difficulty: ${selectedDifficulty}`}
            </Badge>
          )}
        </div>
      </div>

      {/* Quiz Grid/List */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${viewMode}-${sortBy}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {sortedQuizzes.map((quiz, index) => (
              <motion.div
                key={quiz.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <QuizCard
                  title={quiz.title}
                  description={quiz.description}
                  difficulty={quiz.difficulty}
                  duration={quiz.duration}
                  participants={quiz.participants}
                  rating={quiz.rating}
                  points={quiz.points}
                  onStart={() => router.push('/quiz')}
                  onSupermanTransition={handleSupermanTransition}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {sortedQuizzes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No quizzes found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters
            </p>
          </motion.div>
        )}
      </div>

      <SupermanTransition
        isVisible={showSupermanTransition}
        onComplete={handleSupermanComplete}
        duration={1200}
        isMicroInteraction={true}
      />
    </div>
  );
}
