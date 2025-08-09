"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, Clock, Flag, Plus, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const priorities = [
  { value: "low", label: "Low", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
  { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300" },
  { value: "high", label: "High", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300" },
]

const categories = [
  { value: "work", label: "Work", icon: "💼" },
  { value: "personal", label: "Personal", icon: "🏠" },
  { value: "health", label: "Health", icon: "💪" },
  { value: "learning", label: "Learning", icon: "📚" },
  { value: "creative", label: "Creative", icon: "🎨" },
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

export default function NewTaskPage() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "",
    dueDate: "",
    dueTime: "",
    isRecurring: false,
    tags: [] as string[],
  })
  const [newTag, setNewTag] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically save to your database
    console.log("Creating task:", task)
    // Redirect back to dashboard or tasks list
  }

  const addTag = () => {
    if (newTag.trim() && !task.tags.includes(newTag.trim())) {
      setTask({ ...task, tags: [...task.tags, newTag.trim()] })
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTask({ ...task, tags: task.tags.filter((tag) => tag !== tagToRemove) })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto space-y-8"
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
              Create New Task
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Add a new task to stay organized and productive</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5 text-blue-500" />
                  <span>Task Details</span>
                </CardTitle>
                <CardDescription>Fill in the information for your new task</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Task Title */}
                  <div className="space-y-2">
                    <Label htmlFor="title">Task Title *</Label>
                    <Input
                      id="title"
                      placeholder="What needs to be done?"
                      value={task.title}
                      onChange={(e) => setTask({ ...task, title: e.target.value })}
                      className="text-lg"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Add more details about this task..."
                      value={task.description}
                      onChange={(e) => setTask({ ...task, description: e.target.value })}
                      rows={4}
                    />
                  </div>

                  {/* Priority and Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select value={task.priority} onValueChange={(value) => setTask({ ...task, priority: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {priorities.map((priority) => (
                            <SelectItem key={priority.value} value={priority.value}>
                              <div className="flex items-center space-x-2">
                                <Flag className="h-4 w-4" />
                                <span>{priority.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={task.category} onValueChange={(value) => setTask({ ...task, category: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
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

                  {/* Due Date and Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dueDate">Due Date</Label>
                      <div className="relative">
                        <Input
                          id="dueDate"
                          type="date"
                          value={task.dueDate}
                          onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
                        />
                        <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dueTime">Due Time</Label>
                      <div className="relative">
                        <Input
                          id="dueTime"
                          type="time"
                          value={task.dueTime}
                          onChange={(e) => setTask({ ...task, dueTime: e.target.value })}
                        />
                        <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <Label>Tags</Label>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Add a tag..."
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                      />
                      <Button type="button" onClick={addTag} size="icon" variant="outline">
                        <Tag className="h-4 w-4" />
                      </Button>
                    </div>
                    {task.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {task.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 dark:hover:bg-red-900 dark:hover:text-red-300"
                            onClick={() => removeTag(tag)}
                          >
                            {tag} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Recurring Task */}
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="recurring"
                      checked={task.isRecurring}
                      onCheckedChange={(checked) => setTask({ ...task, isRecurring: checked })}
                    />
                    <Label htmlFor="recurring">Make this a recurring task</Label>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex space-x-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                    >
                      Create Task
                    </Button>
                    <Link href="/">
                      <Button type="button" variant="outline" className="px-8 bg-transparent">
                        Cancel
                      </Button>
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Preview Sidebar */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Task Preview</CardTitle>
                <CardDescription>How your task will appear</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-lg">{task.title || "Task title will appear here"}</h3>
                    {task.priority && (
                      <Badge className={priorities.find((p) => p.value === task.priority)?.color}>
                        {priorities.find((p) => p.value === task.priority)?.label}
                      </Badge>
                    )}
                  </div>

                  {task.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{task.description}</p>
                  )}

                  <div className="flex flex-wrap gap-2 text-xs">
                    {task.category && (
                      <Badge variant="outline">
                        {categories.find((c) => c.value === task.category)?.icon}{" "}
                        {categories.find((c) => c.value === task.category)?.label}
                      </Badge>
                    )}
                    {task.dueDate && <Badge variant="outline">📅 {new Date(task.dueDate).toLocaleDateString()}</Badge>}
                    {task.dueTime && <Badge variant="outline">🕐 {task.dueTime}</Badge>}
                    {task.isRecurring && <Badge variant="outline">🔄 Recurring</Badge>}
                  </div>

                  {task.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {task.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
              <CardHeader>
                <CardTitle className="text-blue-700 dark:text-blue-300">💡 Quick Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-blue-600 dark:text-blue-400">
                <p>• Use clear, actionable titles</p>
                <p>• Set realistic due dates</p>
                <p>• Add tags for easy filtering</p>
                <p>• Break large tasks into smaller ones</p>
                <p>• Use priorities to focus on what matters</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
