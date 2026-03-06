
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, MapPin, Star, Repeat, MessageCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const matchingUsers = [
  {
    id: "1",
    name: "Alex Rivera",
    major: "Digital Media",
    canTeach: ["Photography", "Video Editing"],
    wantsToLearn: ["Python", "UI Design"],
    rating: 4.9,
    image: "https://picsum.photos/seed/alex/100/100"
  },
  {
    id: "2",
    name: "Sarah Chen",
    major: "Computer Science",
    canTeach: ["Python", "Data Science"],
    wantsToLearn: ["Photography", "Public Speaking"],
    rating: 4.8,
    image: "https://picsum.photos/seed/sarah/100/100"
  },
  {
    id: "3",
    name: "Marcus Thorne",
    major: "Business Admin",
    canTeach: ["Public Speaking", "Marketing"],
    wantsToLearn: ["Video Editing", "Excel"],
    rating: 4.7,
    image: "https://picsum.photos/seed/marcus/100/100"
  },
  {
    id: "4",
    name: "Elena Rodriguez",
    major: "Graphic Design",
    canTeach: ["UI Design", "Figma"],
    wantsToLearn: ["Marketing", "French"],
    rating: 5.0,
    image: "https://picsum.photos/seed/elena/100/100"
  }
];

export default function SkillSwapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-headline font-bold">Skill Swap Marketplace</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Exchange your knowledge for someone else's. No money involved, just pure peer-to-peer learning.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-72 space-y-6">
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <h3 className="font-headline font-semibold">Refine Search</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Skills you offer</Label>
                <Input placeholder="e.g. Python" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Skills you want</Label>
                <Input placeholder="e.g. Photography" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Campus/Location</Label>
                <Input placeholder="Search location" className="rounded-xl" />
              </div>
            </div>
            <Button className="w-full rounded-xl bg-primary text-primary-foreground">Search Matches</Button>
          </div>
        </div>

        {/* Main Feed */}
        <div className="flex-1 space-y-8">
          <Tabs defaultValue="matches" className="w-full">
            <TabsList className="bg-white/50 p-1 rounded-2xl border mb-6">
              <TabsTrigger value="matches" className="rounded-xl px-8">Suggested Matches</TabsTrigger>
              <TabsTrigger value="requests" className="rounded-xl px-8">Active Requests</TabsTrigger>
              <TabsTrigger value="recent" className="rounded-xl px-8">Recently Added</TabsTrigger>
            </TabsList>

            <TabsContent value="matches" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matchingUsers.map((user) => (
                <Card key={user.id} className="border-none shadow-sm hover:shadow-xl transition-all rounded-3xl overflow-hidden group">
                  <CardContent className="p-8 space-y-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16 border-4 border-primary/20">
                        <AvatarImage src={user.image} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xl font-bold">{user.name}</h4>
                          <div className="flex items-center text-yellow-500 gap-1 text-sm">
                            <Star className="h-4 w-4 fill-current" />
                            <span>{user.rating}</span>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {user.major} Student
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                        <p className="text-xs font-bold text-primary-foreground mb-2 uppercase tracking-wider">Can Teach</p>
                        <div className="flex flex-wrap gap-1">
                          {user.canTeach.map(s => <Badge key={s} variant="secondary" className="bg-white/50">{s}</Badge>)}
                        </div>
                      </div>
                      <div className="p-4 bg-accent/10 rounded-2xl border border-accent/20">
                        <p className="text-xs font-bold text-accent-foreground mb-2 uppercase tracking-wider">Wants To Learn</p>
                        <div className="flex flex-wrap gap-1">
                          {user.wantsToLearn.map(s => <Badge key={s} variant="outline" className="bg-white/50 border-accent/30">{s}</Badge>)}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button className="flex-1 rounded-xl bg-primary text-primary-foreground gap-2 font-bold group-hover:scale-[1.02] transition-transform">
                        <Repeat className="h-4 w-4" /> Send Swap Request
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-xl h-10 w-10">
                        <MessageCircle className="h-5 w-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="requests" className="text-center py-20 bg-white/50 rounded-[3rem] border-2 border-dashed border-muted-foreground/20">
              <div className="max-w-xs mx-auto space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <Repeat className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold">No Active Requests</h3>
                <p className="text-muted-foreground">When you send or receive swap requests, they will appear here.</p>
                <Button variant="link" className="text-primary">Find people to swap with</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
  return <label className={`text-sm font-semibold mb-2 block ${className}`}>{children}</label>;
}
