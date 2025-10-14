"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Eye, MessageSquare, Calendar, MapPin, Star, Settings, Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function StudioDashboard() {
  const studioStats = { jobsOpen: 4, applicants: 23, interviews: 5, hiresThisMonth: 2 }
  const studioJobs = [
    { id: 101, title: "Reformer Instructor — AM Classes", location: "South Yarra, VIC", applicants: 7, status: "Open" },
    { id: 102, title: "Senior Instructor — Comprehensive", location: "Bondi, NSW", applicants: 9, status: "Open" },
  ]

  return (
    <div className="min-h-screen bg-[hsl(var(--pc-cream))]">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-semibold">Pilates Connect</Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/studio/dashboard" className="text-[hsl(var(--pc-ink))] font-medium">Dashboard</Link>
              <Link href="/post-job" className="hover:underline">Post Job</Link>
              <Link href="/browse-instructors" className="hover:underline">Find Instructors</Link>
              <Link href="/messages" className="hover:underline">Messages</Link>
            </nav>

            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm"><Bell className="h-5 w-5" /></Button>
              <Button variant="ghost" size="sm"><Settings className="h-5 w-5" /></Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>ST</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, Studio!</h1>
          <p className="text-[hsl(var(--pc-ink-3))]">Manage Pilates roles, applicants, interviews, and messages.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-[hsl(var(--pc-ink-3))]">Jobs Open</p><p className="text-3xl font-bold">{studioStats.jobsOpen}</p></div>
              <div className="bg-blue-100 p-3 rounded-full"><Eye className="h-6 w-6 text-blue-600" /></div>
            </div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-[hsl(var(--pc-ink-3))]">Applicants</p><p className="text-3xl font-bold">{studioStats.applicants}</p></div>
              <div className="bg-[hsl(var(--pc-blush-100))] p-3 rounded-full"><MessageSquare className="h-6 w-6 text-[hsl(var(--pc-ink))]" /></div>
            </div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-[hsl(var(--pc-ink-3))]">Interviews</p><p className="text-3xl font-bold">{studioStats.interviews}</p></div>
              <div className="bg-green-100 p-3 rounded-full"><Calendar className="h-6 w-6 text-green-600" /></div>
            </div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-[hsl(var(--pc-ink-3))]">Hires (30d)</p><p className="text-3xl font-bold">{studioStats.hiresThisMonth}</p></div>
              <div className="bg-purple-100 p-3 rounded-full"><Star className="h-6 w-6 text-purple-600" /></div>
            </div>
          </CardContent></Card>
        </div>

        {/* Main */}
        <Tabs defaultValue="jobs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="jobs">Jobs Posted</TabsTrigger>
            <TabsTrigger value="applicants">Applicants</TabsTrigger>
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
          </TabsList>

          {/* Jobs */}
          <TabsContent value="jobs" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Your Pilates Roles</h2>
              <Button asChild className="bg-[hsl(var(--pc-ink))] hover:opacity-90">
                <Link href="/post-job"><Plus className="h-4 w-4 mr-2" />Post Job</Link>
              </Button>
            </div>

            {studioJobs.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{job.title}</h3>
                      <div className="flex items-center gap-4 text-gray-600">
                        <span className="inline-flex items-center"><MapPin className="h-4 w-4 mr-1" />{job.location}</span>
                        <Badge variant="secondary">Open</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-[hsl(var(--pc-blush-100))] text-[hsl(var(--pc-ink))]">{job.applicants} applicants</Badge>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="applicants">
            <Card><CardContent className="p-6 text-[hsl(var(--pc-ink-3))]">Applicant list UI (filter by job, stage, rating) — plus quick DM.</CardContent></Card>
          </TabsContent>

          <TabsContent value="interviews">
            <Card><CardContent className="p-6 text-[hsl(var(--pc-ink-3))]">Interview schedule UI — confirm, message, reschedule.</CardContent></Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
