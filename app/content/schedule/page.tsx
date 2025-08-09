"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, Clock, Globe, LinkIcon, Plus, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const contentTypes = [
  {
    value: "meeting",
    label: "Meeting",
    icon: "👥",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  },
  {
    value: "presentation",
    label: "Presentation",
    icon: "📊",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  },
  {
    value: "workshop",
    label: "Workshop",
    icon: "🛠️",
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  },
  {
    value: "webinar",
    label: "Webinar",
    icon: "🎥",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  },
  {
    value: "call",
    label: "Call",
    icon: "📞",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  },
  {
    value: "event",
    label: "Event",
    icon: "🎉",
    color: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
  },
]

const reminderOptions = [
  { value: "5", label: "5 minutes before" },
  { value: "15", label: "15 minutes before" },
  { value: "30", label: "30 minutes before" },
  { value: "60", label: "1 hour before" },
  { value: "1440", label: "1 day before" },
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

export default function ScheduleContentPage() {
  const [content, setContent] = useState({
    title: "",
    description: "",
    type: "",
    date: "",
    time: "",
    duration: "",
    location: "",
    meetingLink: "",
    isRecurring: false,
    reminder: "15",
    attendees: [] as string[],
  })
  const [newAttendee, setNewAttendee] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Scheduling content:", content)
    // Here you would save to your database
  }

  const addAttendee = () => {
    if (newAttendee.trim() && !content.attendees.includes(newAttendee.trim())) {
      setContent({ ...content, attendees: [...content.attendees, newAttendee.trim()] })
      setNewAttendee("")
    }
  }

  const removeAttendee = (attendeeToRemove: string) => {
    setContent({ ...content, attendees: content.attendees.filter((attendee) => attendee !== attendeeToRemove) })
  }

  const selectedType = contentTypes.find((type) => type.value === content.type)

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
              Schedule Content
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Plan and organize your meetings, presentations, and events
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-purple-500" />
                  <span>Content Details</span>
                </CardTitle>
                <CardDescription>Fill in the information for your scheduled content</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Title and Type */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        placeholder="What's the title of your content?"
                        value={content.title}
                        onChange={(e : any) => setContent({ ...content, title: e.target.value })}
                        className="text-lg"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Content Type</Label>
                      <Select value={content.type} onValueChange={(value) => setContent({ ...content, type: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select content type" />
                        </SelectTrigger>
                        <SelectContent>
                          {contentTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center space-x-2">
                                <span>{type.icon}</span>
                                <span>{type.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Add agenda, notes, or additional details..."
                      value={content.description}
                      onChange={(e : any) => setContent({ ...content, description: e.target.value })}
                      rows={4}
                    />
                  </div>

                  {/* Date, Time, and Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date *</Label>
                      <div className="relative">
                        <Input
                          id="date"
                          type="date"
                          value={content.date}
                          onChange={(e : any) => setContent({ ...content, date: e.target.value })}
                          required
                        />
                        <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time">Time *</Label>
                      <div className="relative">
                        <Input
                          id="time"
                          type="time"
                          value={content.time}
                          onChange={(e : any) => setContent({ ...content, time: e.target.value })}
                          required
                        />
                        <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Input
                        id="duration"
                        type="number"
                        placeholder="60"
                        value={content.duration}
                        onChange={(e : any) => setContent({ ...content, duration: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Location and Meeting Link */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <div className="relative">
                        <Input
                          id="location"
                          placeholder="Conference room, address, etc."
                          value={content.location}
                          onChange={(e : any) => setContent({ ...content, location: e.target.value })}
                        />
                        <Globe className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="meetingLink">Meeting Link</Label>
                      <div className="relative">
                        <Input
                          id="meetingLink"
                          placeholder="Zoom, Teams, Meet link..."
                          value={content.meetingLink}
                          onChange={(e : any) => setContent({ ...content, meetingLink: e.target.value })}
                        />
                        <LinkIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Attendees */}
                  <div className="space-y-2">
                    <Label>Attendees</Label>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Add attendee email..."
                        value={newAttendee}
                        onChange={(e : any) => setNewAttendee(e.target.value)}
                        onKeyPress={(e : any) => e.key === "Enter" && (e.preventDefault(), addAttendee())}
                      />
                      <Button type="button" onClick={addAttendee} size="icon" variant="outline">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {content.attendees.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {content.attendees.map((attendee) => (
                          <Badge
                            key={attendee}
                            variant="secondary"
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 dark:hover:bg-red-900 dark:hover:text-red-300"
                            onClick={() => removeAttendee(attendee)}
                          >
                            {attendee} ×
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Reminder and Recurring */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Reminder</Label>
                      <Select
                        value={content.reminder}
                        onValueChange={(value) => setContent({ ...content, reminder: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {reminderOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center space-x-2 pt-6">
                      <Switch
                        id="recurring"
                        checked={content.isRecurring}
                        onCheckedChange={(checked) => setContent({ ...content, isRecurring: checked })}
                      />
                      <Label htmlFor="recurring">Recurring event</Label>
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex space-x-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                    >
                      Schedule Content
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
                <CardTitle>Content Preview</CardTitle>
                <CardDescription>How your scheduled content will appear</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-lg">{content.title || "Content title will appear here"}</h3>
                    {selectedType && (
                      <Badge className={selectedType.color}>
                        {selectedType.icon} {selectedType.label}
                      </Badge>
                    )}
                  </div>

                  {content.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{content.description}</p>
                  )}

                  <div className="space-y-2 text-sm">
                    {content.date && content.time && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        <span>
                          {new Date(content.date).toLocaleDateString()} at {content.time}
                        </span>
                      </div>
                    )}

                    {content.duration && (
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-slate-400" />
                        <span>{content.duration} minutes</span>
                      </div>
                    )}

                    {content.location && (
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-slate-400" />
                        <span>{content.location}</span>
                      </div>
                    )}

                    {content.meetingLink && (
                      <div className="flex items-center space-x-2">
                        <Video className="h-4 w-4 text-slate-400" />
                        <span className="text-blue-500 hover:underline cursor-pointer">Join meeting</span>
                      </div>
                    )}
                  </div>

                  {content.attendees.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs text-slate-500 mb-1">Attendees ({content.attendees.length})</p>
                      <div className="flex flex-wrap gap-1">
                        {content.attendees.slice(0, 3).map((attendee) => (
                          <Badge key={attendee} variant="outline" className="text-xs">
                            {attendee}
                          </Badge>
                        ))}
                        {content.attendees.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{content.attendees.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Calendar View */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
              <CardHeader>
                <CardTitle className="text-purple-700 dark:text-purple-300">📅 This Week</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="p-2 bg-white/50 dark:bg-slate-800/50 rounded">
                  <p className="font-medium">Today</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">2 scheduled items</p>
                </div>
                <div className="p-2 bg-white/30 dark:bg-slate-800/30 rounded">
                  <p className="font-medium">Tomorrow</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">1 scheduled item</p>
                </div>
                <div className="p-2 bg-white/20 dark:bg-slate-800/20 rounded">
                  <p className="font-medium">This Week</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">5 total items</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
