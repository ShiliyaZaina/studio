
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookOpen, Repeat, Star, Clock, CheckCircle2, Layout, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const enrolledCourses = [
  {
    id: "1",
    title: "Figma UI Design Basics",
    teacher: "Sarah Johnson",
    progress: 65,
    lastAccessed: "2 days ago",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  },
  {
    id: "2",
    title: "Python Programming for Beginners",
    teacher: "Michael Chen",
    progress: 30,
    lastAccessed: "5 hours ago",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  }
];

const activeSwaps = [
  {
    id: "s1",
    partner: "Alex Rivera",
    topic: "Photography for Python",
    status: "In Progress",
    nextSession: "Tomorrow, 4:00 PM"
  }
];

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-background pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-4">
          <div className="glass-panel p-6 rounded-3xl space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">Main Menu</h3>
              <nav className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl bg-primary/10 text-primary-foreground">
                  <Layout className="h-4 w-4" /> Overview
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-white/50">
                  <BookOpen className="h-4 w-4" /> My Courses
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-white/50">
                  <Repeat className="h-4 w-4" /> Skill Swaps
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-white/50">
                  <Star className="h-4 w-4" /> Saved Courses
                </Button>
              </nav>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">Account</h3>
              <nav className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:bg-white/50">
                  <Settings className="h-4 w-4" /> Settings
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl hover:text-destructive">
                  <LogOut className="h-4 w-4" /> Logout
                </Button>
              </nav>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Welcome back, John! 👋</h1>
              <p className="text-muted-foreground">You've completed 12% of your goals this week.</p>
            </div>
            <div className="flex gap-3">
              <Button className="rounded-xl skillswap-gradient text-primary-foreground font-bold shadow-lg">Browse More Courses</Button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Cards */}
            <Card className="rounded-3xl border-none shadow-sm bg-blue-50/50">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Enrolled</p>
                  <p className="text-2xl font-bold">4 Courses</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-none shadow-sm bg-green-50/50">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold">2 Courses</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-none shadow-sm bg-purple-50/50">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center">
                  <Repeat className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Swaps</p>
                  <p className="text-2xl font-bold">1 Active</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* My Courses */}
            <Card className="rounded-[2.5rem] border-none shadow-xl overflow-hidden bg-white">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="flex justify-between items-center">
                  Continue Learning
                  <Button variant="ghost" size="sm" className="text-primary">View all</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="group p-4 border rounded-[2rem] hover:bg-muted/30 transition-all flex flex-col sm:flex-row gap-4">
                    <div className="relative w-full sm:w-32 h-24 rounded-2xl overflow-hidden shrink-0">
                      <Image src={course.image} alt={course.title} fill className="object-cover" />
                    </div>
                    <div className="flex-grow space-y-3">
                      <div>
                        <h4 className="font-bold leading-tight group-hover:text-primary transition-colors">{course.title}</h4>
                        <p className="text-xs text-muted-foreground">Taught by {course.teacher}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span>{course.progress}% Complete</span>
                          <span className="text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> {course.lastAccessed}</span>
                        </div>
                        <Progress value={course.progress} className="h-2 rounded-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Active Swaps */}
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-white">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="flex justify-between items-center">
                  Active Swaps
                  <Button variant="ghost" size="sm" className="text-primary">Manage</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                {activeSwaps.map((swap) => (
                  <div key={swap.id} className="p-6 border rounded-[2rem] bg-secondary/5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={`https://picsum.photos/seed/${swap.partner}/100/100`} />
                          <AvatarFallback>{swap.partner[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-bold">{swap.partner}</h4>
                          <p className="text-xs text-muted-foreground">{swap.topic}</p>
                        </div>
                      </div>
                      <Badge className="bg-primary/20 text-primary-foreground">{swap.status}</Badge>
                    </div>
                    
                    <div className="bg-white/50 rounded-2xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-medium">Next: {swap.nextSession}</span>
                      </div>
                      <Button size="sm" variant="outline" className="rounded-lg h-8">Join Session</Button>
                    </div>
                    
                    <Button className="w-full rounded-xl bg-primary text-primary-foreground gap-2">
                      <MessageCircle className="h-4 w-4" /> Chat with {swap.partner.split(' ')[0]}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}
