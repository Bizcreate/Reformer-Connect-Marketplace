"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Plus, Eye, MessageSquare, Calendar, MapPin, DollarSign,
  TrendingUp, Star, Settings, Bell,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function InstructorDashboard() {
  const instructorStats = { profileViews: 156, applicationsSubmitted: 8, interviewsScheduled: 3 }
  const recentApplications = [
    { id: 1, jobTitle: "Reformer Instructor", studio: "Pilates Loft Melbourne", location: "Melbourne CBD, VIC", appliedDate: "2 days ago", status: "Under Review", rate: "$90–110/class" },
    { id: 2, jobTitle: "Senior Instructor — Comprehensive", studio: "Bondi Flow Pilates", location: "Bondi, NSW", appliedDate: "5 days ago", status: "Interview Scheduled", rate: "$100–120/class" },
  ]

  return (
    <div className="min-h-screen bg-[hsl(var(--pc-cream))]">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-semibold">Pilates Connect</Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/instructor/dashboard" className="text-[hsl(var(--pc-ink))] font-medium">Dashboard</Link>
              <Link href="/jobs" className="hover:underline">Browse Jobs</Link>
              <Link href="/post-availability" className="hover:underline">Post Availability</Link>
              <Link href="/messages" className="hover:underline">Messages</Link>
            </nav>

            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm"><Bell className="h-5 w-5" /></Button>
              <Button variant="ghost" size="sm"><Settings className="h-5 w-5" /></Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>PC</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back!</h1>
          <p className="text-[hsl(var(--pc-ink-3))]">Track your Pilates career: availability, jobs, applications, and interviews.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[hsl(var(--pc-ink-3))]">Profile Views</p>
                <p className="text-3xl font-bold">{instructorStats.profileViews}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full"><Eye className="h-6 w-6 text-blue-600" /></div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" /> +12% from last week
            </div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[hsl(var(--pc-ink-3))]">Applications</p>
                <p className="text-3xl font-bold">{instructorStats.applicationsSubmitted}</p>
              </div>
              <div className="bg-[hsl(var(--pc-blush-100))] p-3 rounded-full"><MessageSquare className="h-6 w-6 text-[hsl(var(--pc-ink))]" /></div>
            </div>
            <div className="mt-4 text-sm text-[hsl(var(--pc-ink-3))]">This month</div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[hsl(var(--pc-ink-3))]">Interviews</p>
                <p className="text-3xl font-bold">{instructorStats.interviewsScheduled}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full"><Calendar className="h-6 w-6 text-green-600" /></div>
            </div>
            <div className="mt-4 text-sm text-[hsl(var(--pc-ink-3))]">Scheduled</div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[hsl(var(--pc-ink-3))]">Success Rate</p>
                <p className="text-3xl font-bold">67%</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full"><Star className="h-6 w-6 text-purple-600" /></div>
            </div>
            <div className="mt-4"><Progress value={67} className="h-2" /></div>
          </CardContent></Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="availability" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="availability">My Availability</TabsTrigger>
            <TabsTrigger value="jobs">Recommended Jobs</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
          </TabsList>

          {/* Availability */}
          <TabsContent value="availability" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Availability</h2>
              <Button asChild className="bg-[hsl(var(--pc-ink))] hover:opacity-90">
                <Link href="/post-availability"><Plus className="h-4 w-4 mr-2" />Post Availability</Link>
              </Button>
            </div>
            <Card><CardContent className="p-6 text-[hsl(var(--pc-ink-3))]">Your upcoming availability posts show here.</CardContent></Card>
          </TabsContent>

          {/* Jobs */}
          <TabsContent value="jobs" className="space-y-4">
            <Card><CardContent className="p-6 text-[hsl(var(--pc-ink-3))]">Job recommendations (by Pilates level & equipment) show here.</CardContent></Card>
          </TabsContent>

          {/* Applications */}
          <TabsContent value="applications" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Applications</h2>
              <Button asChild className="bg-[hsl(var(--pc-ink))] hover:opacity-90">
                <Link href="/jobs"><Plus className="h-4 w-4 mr-2" />Apply to More Jobs</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {recentApplications.map((a) => (
                <Card key={a.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{a.jobTitle}</h3>
                        <div className="flex items-center gap-4 text-gray-600 mb-2">
                          <span className="font-medium text-[hsl(var(--pc-ink))]">{a.studio}</span>
                          <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1" />{a.location}</span>
                          <span className="inline-flex items-center"><DollarSign className="h-4 w-4 mr-1" />{a.rate}</span>
                        </div>
                        <div className="text-sm text-[hsl(var(--pc-ink-3))]">Applied {a.appliedDate}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          className={a.status === "Interview Scheduled" ? "bg-green-500 text-white" : "bg-yellow-500 text-white"}
                        >
                          {a.status}
                        </Badge>
                        <Button variant="outline" size="sm">View Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Interviews */}
          <TabsContent value="interviews" className="space-y-4">
            <Card><CardContent className="p-6 text-[hsl(var(--pc-ink-3))]">Upcoming interviews with join/reschedule + DM thread.</CardContent></Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
