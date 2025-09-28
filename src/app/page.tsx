"use client";

import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { AnimatedCounter } from "@/components/animated/animated-counter";
import { ProgressRing } from "@/components/animated/progress-ring";
import { Trophy, Users, Brain, Zap, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

const stats = [
  { icon: Users, value: 15000, label: "Active Learners", suffix: "+" },
  { icon: Brain, value: 2500, label: "Quizzes Completed", suffix: "+" },
  { icon: Trophy, value: 98, label: "Success Rate", suffix: "%" },
  { icon: Zap, value: 4.9, label: "Average Rating", suffix: "/5" },
];

const features = [
  {
    icon: Brain,
    title: "Smart Learning",
    description: "Adaptive quizzes that match your skill level",
  },
  {
    icon: Trophy,
    title: "Gamified Experience",
    description: "Earn points, badges, and climb leaderboards",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Instant feedback and smooth animations",
  },
  {
    icon: Users,
    title: "Team Competition",
    description: "Challenge colleagues and track progress",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between p-6 lg:px-8"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            SEALS
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/quizzes" className="text-muted-foreground hover:text-primary transition-colors">
            Quizzes
          </Link>
          <Link href="/leaderboard" className="text-muted-foreground hover:text-primary transition-colors">
            Leaderboard
          </Link>
          <GradientButton gradient="from-blue-500 to-purple-600" size="sm">
            Get Started
          </GradientButton>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="px-6 lg:px-8 py-12 lg:py-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Supercharge
                </span>
                <br />
                <span className="text-foreground">Your Learning</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Experience the most engaging, gamified learning platform that makes mastering knowledge addictive and fun.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GradientButton
                  gradient="from-blue-500 via-purple-500 to-pink-500"
                  size="lg"
                  className="text-lg px-8 py-4"
                >
                  Start Learning Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </GradientButton>
                <GradientButton
                  gradient="from-slate-500 to-slate-600"
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-4"
                >
                  Watch Demo
                </GradientButton>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-3">
                    <ProgressRing progress={100} size={60} className="text-primary">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </ProgressRing>
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">
                    <AnimatedCounter value={stat.value} />
                    {stat.suffix}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="group"
                >
                  <div className="bg-card border border-border/50 rounded-xl p-6 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 py-20"
        >
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Level Up Your Knowledge?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of learners who are already mastering new skills with our gamified platform.
            </p>
            <GradientButton
              gradient="from-blue-500 via-purple-500 to-pink-500"
              size="lg"
              className="text-lg px-8 py-4"
            >
              Start Your Journey
              <Star className="w-5 h-5 ml-2" />
            </GradientButton>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
