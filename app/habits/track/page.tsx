"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, CheckCircle2, Flame, Plus, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

const habitCategories = [
  {
    value: "health",
    label: "Health & Fitness",
    icon: "💪",
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  },
  {
    value: "mindfulness",
    label: "Mindfulness",
    icon: "🧘",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    value: "productivity",
    label: "Productivity",
    icon: "⚡",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    value: "learning",
    label: "Learning",
    icon: "📚",
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  },
  {
    value: "social",
    label: "Social",
    icon: "👥",
    color: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
  },
  {
    value: "creative",
    label: "Creative",
    icon: "🎨",
    color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
  },
]

const frequencies = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
]

// Mock existing habits
const existingHabits = [
  {
    id: "1",
    name: "Morning Exercise",
    category: "health",
    currentStreak: 12,
    bestStreak: 25,
    frequency: "daily",
    completedToday: true,
  },
  {
    id: "2",
    name: "Reading",
    category: "learning",
    currentStreak: 8,
    bestStreak: 15,
    frequency: "daily",
    completedToday: false,
  },
  {
    id: "3",
    name: "Meditation",
    category: "mindfulness",
    currentStreak: 20,
    bestStreak: 20,
    frequency: "daily",
    completedToday: true,
  },
  {
    id: "4",
    name: "No Social Media",
    category: "productivity",
    currentStreak: 5,
    bestStreak: 14,
    frequency: "daily",
    completedToday: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
    },
  },
}

export default function TrackHabitsPage() {
  const [newHabit, setNewHabit] = useState({
    name: "",
    description: "",
    category: "",
    frequency: "daily",
    targetDays: "",
  })
  const [habits, setHabits] = useState(existingHabits)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating habit:", newHabit)
    // Here you would save to your database
    setNewHabit({
      name: "",
      description: "",
      category: "",
      frequency: "daily",
      targetDays: "",
    })
  }

  const toggleHabitCompletion = (habitId: string) => {
    setHabits(
      habits.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              completedToday: !habit.completedToday,
              currentStreak: !habit.completedToday ? habit.currentStreak + 1 : Math.max(0, habit.currentStreak - 1),
            }
          : habit,
      ),
    )
  }

  const completedToday = habits.filter((habit) => habit.completedToday).length
  const totalHabits = habits.length
  const completionRate = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center space-x-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Track Habits
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Build consistency and track your progress</p>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Today's Progress</CardTitle>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-2xl font-bold">
                  {completedToday}/{totalHabits}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={completionRate} className="bg-emerald-400/30" />
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Best Streak</CardTitle>
              <div className="flex items-center space-x-2">
                <Flame className="h-5 w-5" />
                <span className="text-2xl font-bold">{Math.max(...habits.map((h) => h.bestStreak))}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">days in a row</p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Active Habits</CardTitle>
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span className="text-2xl font-bold">{totalHabits}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">being tracked</p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Avg Streak</CardTitle>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-2xl font-bold">
                  {Math.round(habits.reduce((acc, habit) => acc + habit.currentStreak, 0) / totalHabits) || 0}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">days average</p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Habit List */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-emerald-500" />
                  <span>Today's Habits</span>
                </CardTitle>
                <CardDescription>Mark your habits as complete for today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {habits.map((habit, index) => {
                  const category = habitCategories.find((cat) => cat.value === habit.category)
                  return (
                    <motion.div
                      key={habit.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleHabitCompletion(habit.id)}
                          className={`h-8 w-8 rounded-full ${
                            habit.completedToday
                              ? "bg-green-500 text-white hover:bg-green-600"
                              : "border-2 border-slate-300 dark:border-slate-600 hover:border-green-500"
                          }`}
                        >
                          {habit.completedToday && <CheckCircle2 className="h-4 w-4" />}
                        </Button>

                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium">{habit.name}</h4>
                            {category && (
                              <Badge className={category.color} variant="secondary">
                                {category.icon} {category.label}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Current: {habit.currentStreak} days • Best: {habit.bestStreak} days
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="font-bold text-lg">{habit.currentStreak}</span>
                      </div>
                    </motion.div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Add New Habit Form */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5 text-blue-500" />
                  <span>Add New Habit</span>
                </CardTitle>
                <CardDescription>Create a new habit to track</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="habitName">Habit Name *</Label>
                      <Input
                        id="habitName"
                        placeholder="e.g., Morning Exercise"
                        value={newHabit.name}
                        onChange={(e : any) => setNewHabit({ ...newHabit, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select
                        value={newHabit.category}
                        onValueChange={(value : any) => setNewHabit({ ...newHabit, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {habitCategories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center space-x-2">
                                <span>{category.icon}</span>
                                <span>{category.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="What does this habit involve?"
                      value={newHabit.description}
                      onChange={(e : any) => setNewHabit({ ...newHabit, description: e.target.value })}
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Frequency</Label>
                      <Select
                        value={newHabit.frequency}
                        onValueChange={(value) => setNewHabit({ ...newHabit, frequency: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {frequencies.map((freq) => (
                            <SelectItem key={freq.value} value={freq.value}>
                              {freq.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="targetDays">Target Days</Label>
                      <Input
                        id="targetDays"
                        type="number"
                        placeholder="30"
                        value={newHabit.targetDays}
                        onChange={(e : any) => setNewHabit({ ...newHabit, targetDays: e.target.value })}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700"
                  >
                    Add Habit
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Weekly Progress */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <span>This Week</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                  <div key={day} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{day}</span>
                    <div className="flex space-x-1">
                      {habits.map((habit) => (
                        <div
                          key={habit.id}
                          className={`w-3 h-3 rounded-full ${
                            index <= 3 ? "bg-green-500" : "bg-slate-200 dark:bg-slate-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Habit Categories */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950">
              <CardHeader>
                <CardTitle className="text-emerald-700 dark:text-emerald-300">🎯 Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {habitCategories.map((category) => {
                  const count = habits.filter((habit) => habit.category === category.value).length
                  return (
                    <div
                      key={category.value}
                      className="flex items-center justify-between p-2 rounded bg-white/50 dark:bg-slate-800/50"
                    >
                      <div className="flex items-center space-x-2">
                        <span>{category.icon}</span>
                        <span className="text-sm font-medium">{category.label}</span>
                      </div>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Motivation */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950">
              <CardHeader>
                <CardTitle className="text-orange-700 dark:text-orange-300">🔥 Motivation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-orange-600 dark:text-orange-400">
                <p>• Small steps lead to big changes</p>
                <p>• Consistency beats perfection</p>
                <p>• Track progress, not perfection</p>
                <p>• Celebrate small wins</p>
                <p>• Focus on the process, not just results</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
