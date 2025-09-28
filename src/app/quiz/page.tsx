"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { GradientButton } from "@/components/ui/gradient-button";
import { ProgressRing } from "@/components/animated/progress-ring";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Home,
  Flag,
  Trophy,
  Timer
} from "lucide-react";
import Link from "next/link";

interface Question {
  id: string;
  text: string;
  type: "multiple-choice" | "true-false" | "multiple-select";
  options: string[];
  correctAnswer: number[];
  explanation: string;
  points: number;
}

interface QuizAttempt {
  quizId: string;
  title: string;
  questions: Question[];
  timeLimit: number; // in minutes
  totalPoints: number;
}

const mockQuiz: QuizAttempt = {
  quizId: "1",
  title: "React Fundamentals Quiz",
  timeLimit: 15,
  totalPoints: 250,
  questions: [
    {
      id: "q1",
      text: "Which hook is used to perform side effects in React components?",
      type: "multiple-choice",
      options: ["useEffect", "useState", "useContext", "useReducer"],
      correctAnswer: [0],
      explanation: "useEffect is the correct hook for handling side effects like data fetching, subscriptions, or DOM manipulation.",
      points: 40
    },
    {
      id: "q2",
      text: "What is JSX?",
      type: "multiple-choice",
      options: [
        "A JavaScript XML syntax extension",
        "A JavaScript framework",
        "A CSS preprocessor",
        "A database query language"
      ],
      correctAnswer: [0],
      explanation: "JSX is a syntax extension for JavaScript that looks similar to XML and allows you to write HTML-like code in React.",
      points: 35
    },
    {
      id: "q3",
      text: "Which of the following are valid ways to update state in React? (Select all that apply)",
      type: "multiple-select",
      options: [
        "Using setState() in class components",
        "Using useState hook in functional components",
        "Directly mutating this.state",
        "Using useReducer hook"
      ],
      correctAnswer: [0, 1, 3],
      explanation: "You can update state using setState in class components, useState in functional components, and useReducer for complex state logic. Directly mutating state is incorrect.",
      points: 50
    },
    {
      id: "q4",
      text: "Props in React are read-only and cannot be modified by the component receiving them.",
      type: "true-false",
      options: ["True", "False"],
      correctAnswer: [0],
      explanation: "Props are read-only and should never be modified by the component that receives them. They are immutable.",
      points: 30
    },
    {
      id: "q5",
      text: "What is the purpose of the useCallback hook?",
      type: "multiple-choice",
      options: [
        "To memoize values",
        "To memoize functions",
        "To manage component lifecycle",
        "To handle form state"
      ],
      correctAnswer: [1],
      explanation: "useCallback is used to memoize functions, preventing them from being recreated on every render unless their dependencies change.",
      points: 45
    }
  ]
};

export default function QuizTakingPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(mockQuiz.timeLimit * 60);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = mockQuiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / mockQuiz.questions.length) * 100;

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !quizCompleted) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleQuizSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, quizCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (currentQuestion.type === "multiple-choice" || currentQuestion.type === "true-false") {
      setSelectedAnswers([optionIndex]);
    } else {
      setSelectedAnswers(prev =>
        prev.includes(optionIndex)
          ? prev.filter(i => i !== optionIndex)
          : [...prev, optionIndex]
      );
    }
  };

  const handleNext = () => {
    // Save answer
    if (selectedAnswers.length > 0) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: selectedAnswers
      }));
    }

    if (currentQuestionIndex < mockQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswers([]);
    } else {
      handleQuizSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      const previousAnswers = answers[mockQuiz.questions[currentQuestionIndex - 1].id];
      setSelectedAnswers(previousAnswers || []);
    }
  };

  const handleQuizSubmit = () => {
    // Calculate score
    let totalScore = 0;
    mockQuiz.questions.forEach(question => {
      const userAnswer = answers[question.id] || [];
      const isCorrect = arraysEqual(userAnswer.sort(), question.correctAnswer.sort());
      if (isCorrect) {
        totalScore += question.points;
      }
    });
    setScore(totalScore);
    setQuizCompleted(true);
    setShowResult(true);
  };

  const arraysEqual = (a: number[], b: number[]) => {
    if (a.length !== b.length) return false;
    return a.every((val, index) => val === b[index]);
  };

  const getAnswerStatus = (question: Question, userAnswer: number[]) => {
    if (userAnswer.length === 0) return "unanswered";
    return arraysEqual(userAnswer.sort(), question.correctAnswer.sort()) ? "correct" : "incorrect";
  };

  if (showResult) {
    const percentage = Math.round((score / mockQuiz.totalPoints) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-8"
          >
            <div className="flex justify-center mb-6">
              <ProgressRing
                progress={percentage}
                size={120}
                className="text-primary"
              >
                <div className="text-2xl font-bold">
                  {percentage}%
                </div>
              </ProgressRing>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              {passed ? "🎉 Congratulations!" : "📚 Keep Learning!"}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              You scored {score} out of {mockQuiz.totalPoints} points
            </p>
            <div className="flex justify-center gap-4">
              <GradientButton>
                <Trophy className="w-5 h-5 mr-2" />
                View Certificate
              </GradientButton>
              <Link href="/quizzes">
                <GradientButton variant="outline">
                  <Home className="w-5 h-5 mr-2" />
                  Back to Quizzes
                </GradientButton>
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {mockQuiz.questions.map((question, index) => {
              const userAnswer = answers[question.id] || [];
              const status = getAnswerStatus(question, userAnswer);

              return (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg border-2 ${
                    status === "correct"
                      ? "border-green-500 bg-green-50"
                      : status === "incorrect"
                      ? "border-red-500 bg-red-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold">Question {index + 1}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant={status === "correct" ? "default" : status === "incorrect" ? "destructive" : "secondary"}>
                        {status === "correct" && <CheckCircle className="w-3 h-3 mr-1" />}
                        {status === "incorrect" && <XCircle className="w-3 h-3 mr-1" />}
                        {status === "correct" ? "Correct" : status === "incorrect" ? "Incorrect" : "Unanswered"}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {question.points} pts
                      </span>
                    </div>
                  </div>
                  <p className="mb-3">{question.text}</p>
                  <div className="space-y-2 mb-3">
                    {question.options.map((option, optionIndex) => {
                      const isCorrect = question.correctAnswer.includes(optionIndex);
                      const isSelected = userAnswer.includes(optionIndex);

                      return (
                        <div
                          key={optionIndex}
                          className={`p-2 rounded ${
                            isCorrect
                              ? "bg-green-100 text-green-800"
                              : isSelected && !isCorrect
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100"
                          }`}
                        >
                          {option}
                        </div>
                      );
                    })}
                  </div>
                  <details className="text-sm">
                    <summary className="cursor-pointer text-primary">View Explanation</summary>
                    <p className="mt-2 text-muted-foreground">{question.explanation}</p>
                  </details>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/quizzes">
                <GradientButton variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4" />
                </GradientButton>
              </Link>
              <div>
                <h1 className="text-xl font-bold">{mockQuiz.title}</h1>
                <p className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {mockQuiz.questions.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Timer className="w-4 h-4" />
                <span className={`font-mono ${timeLeft < 300 ? "text-red-500" : "text-muted-foreground"}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <Progress value={progress} className="w-32" />
            </div>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-card border border-border/50 rounded-xl p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{currentQuestion.type.replace("-", " ")}</Badge>
                <Badge variant="secondary">{currentQuestion.points} points</Badge>
              </div>
              <div className="text-sm text-muted-foreground">
                {Math.ceil((timeLeft / (mockQuiz.timeLimit * 60)) * 100)}% time remaining
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-6">{currentQuestion.text}</h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswers.includes(index);

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        isSelected ? "border-primary bg-primary" : "border-muted-foreground"
                      }`}>
                        {isSelected && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <GradientButton
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </GradientButton>

            <div className="flex items-center gap-2">
              <GradientButton
                variant="outline"
                size="sm"
                onClick={() => setShowResult(true)}
              >
                <Flag className="w-4 h-4 mr-2" />
                Review
              </GradientButton>

              <GradientButton
                onClick={handleNext}
                disabled={selectedAnswers.length === 0}
                gradient={selectedAnswers.length === 0 ? "from-gray-400 to-gray-500" : "from-blue-500 to-purple-600"}
              >
                {currentQuestionIndex === mockQuiz.questions.length - 1 ? "Submit Quiz" : "Next"}
                {currentQuestionIndex < mockQuiz.questions.length - 1 && (
                  <ArrowRight className="w-4 h-4 ml-2" />
                )}
              </GradientButton>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
