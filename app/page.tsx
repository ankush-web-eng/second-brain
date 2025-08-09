"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, CheckCircle2, Clock, Flame, Target, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

// Mock data based on your schema
const mockUser = {
  id: "1",
  name: "Alex Johnson",
  email: "alex@example.com",
  profileIcon: "/professional-avatar.png",
}

const mockTasks = [
  { id: "1", description: "Complete morning meditation", isCompleted: true, createdAt: new Date() },
  { id: "2", description: "Review project proposals", isCompleted: false, createdAt: new Date() },
  { id: "3", description: "Workout session", isCompleted: true, createdAt: new Date() },
  { id: "4", description: "Read for 30 minutes", isCompleted: false, createdAt: new Date() },
]

const mockContentItems = [
  { id: "1", title: "Team standup meeting", scheduledTime: new Date(Date.now() + 2 * 60 * 60 * 1000) },
  { id: "2", title: "Client presentation", scheduledTime: new Date(Date.now() + 4 * 60 * 60 * 1000) },
  { id: "3", title: "Design review", scheduledTime: new Date(Date.now() + 6 * 60 * 60 * 1000) },
]

const mockDopamineReset = {
  totalDays: 30,
  completedDays: 18,
}

const mockHabitStreaks = [
  { id: "1", habitName: "Morning Exercise", currentStreak: 12, bestStreak: 25 },
  { id: "2", habitName: "Reading", currentStreak: 8, bestStreak: 15 },
  { id: "3", habitName: "Meditation", currentStreak: 20, bestStreak: 20 },
  { id: "4", habitName: "No Social Media", currentStreak: 5, bestStreak: 14 },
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

export default function Dashboard() {
  const [completedTasks] = useState(mockTasks.filter((task) => task.isCompleted).length)
  const totalTasks = mockTasks.length
  const completionRate = (completedTasks / totalTasks) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Welcome back, {mockUser.name}
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <Avatar className="h-16 w-16 ring-4 ring-white dark:ring-slate-800 shadow-lg">
            <AvatarImage src={mockUser.profileIcon || "/placeholder.svg"} alt={mockUser.name} />
            <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              {mockUser.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </motion.div>

        {/* Stats Overview */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Tasks Completed</CardTitle>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-2xl font-bold">
                  {completedTasks}/{totalTasks}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={completionRate} className="bg-blue-400/30" />
            </CardContent>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Dopamine Reset</CardTitle>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span className="text-2xl font-bold">
                  {mockDopamineReset.completedDays}/{mockDopamineReset.totalDays}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress
                value={(mockDopamineReset.completedDays / mockDopamineReset.totalDays) * 100}
                className="bg-emerald-400/30"
              />
            </CardContent>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Active Habits</CardTitle>
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span className="text-2xl font-bold">{mockHabitStreaks.length}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">
                Avg streak:{" "}
                {Math.round(
                  mockHabitStreaks.reduce((acc, habit) => acc + habit.currentStreak, 0) / mockHabitStreaks.length,
                )}{" "}
                days
              </p>
            </CardContent>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
          </Card>

          <Card className="relative overflow-hidden border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Upcoming Events</CardTitle>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span className="text-2xl font-bold">{mockContentItems.length}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">Next in 2 hours</p>
            </CardContent>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
          </Card>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tasks Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle2 className="h-5 w-5 text-blue-500" />
                  <span>Today&apos;s Tasks</span>
                </CardTitle>
                <CardDescription>Stay focused and productive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800 ${
                      task.isCompleted ? "opacity-60" : ""
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        task.isCompleted ? "bg-green-500 border-green-500" : "border-slate-300 dark:border-slate-600"
                      }`}
                    >
                      {task.isCompleted && <CheckCircle2 className="h-3 w-3 text-white" />}
                    </div>
                    <span className={task.isCompleted ? "line-through text-slate-500" : ""}>{task.description}</span>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Habit Streaks */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span>Habit Streaks</span>
                </CardTitle>
                <CardDescription>Keep the momentum going</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockHabitStreaks.map((habit, index) => (
                  <motion.div
                    key={habit.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700"
                  >
                    <div>
                      <h4 className="font-medium">{habit.habitName}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Best: {habit.bestStreak} days</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="text-xl font-bold">{habit.currentStreak}</span>
                      </div>
                      <p className="text-xs text-slate-500">days</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Dopamine Reset Progress */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-emerald-500" />
                  <span>Dopamine Reset</span>
                </CardTitle>
                <CardDescription>30-day challenge progress</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-500">{mockDopamineReset.completedDays}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    of {mockDopamineReset.totalDays} days completed
                  </p>
                </div>
                <Progress
                  value={(mockDopamineReset.completedDays / mockDopamineReset.totalDays) * 100}
                  className="h-3"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Day 1</span>
                  <span>Day {mockDopamineReset.totalDays}</span>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Content */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <span>Upcoming</span>
                </CardTitle>
                <CardDescription>Scheduled content items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockContentItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-slate-500">
                        {item.scheduledTime.toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/tasks/new">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Add New Task
                  </Button>
                </Link>
                <Link href="/content/schedule">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Content
                  </Button>
                </Link>
                <Link href="/habits/track">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    <Target className="h-4 w-4 mr-2" />
                    Track Habit
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
