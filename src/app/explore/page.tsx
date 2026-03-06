
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, Star, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const allCourses = [
  { id: "1", title: "Figma UI Design Basics", teacher: "Sarah Johnson", rating: 4.8, students: 1250, price: 15, category: "Design", image: "https://images.unsplash.com/photo-1559028012-481c04fa702d" },
  { id: "2", title: "Python Programming for Beginners", teacher: "Michael Chen", rating: 4.9, students: 2100, price: 20, category: "Coding", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c" },
  { id: "3", title: "English Communication Skills", teacher: "Elena Rodriguez", rating: 4.7, students: 850, price: 10, category: "Languages", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d" },
  { id: "4", title: "Video Editing with Premiere Pro", teacher: "David Kim", rating: 4.6, students: 620, price: 25, category: "Video", image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7" },
  { id: "5", title: "Digital Marketing Essentials", teacher: "Alex Rivera", rating: 4.5, students: 430, price: 18, category: "Marketing", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f" },
  { id: "6", title: "Public Speaking Mastery", teacher: "Jessica Lee", rating: 4.8, students: 290, price: 12, category: "Soft Skills", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f" },
];

const categories = ["All", "Design", "Coding", "Languages", "Video", "Marketing", "Soft Skills"];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-bold">Explore Courses</h1>
          <p className="text-muted-foreground">Master new skills with student-led courses.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-10 h-12 rounded-xl" placeholder="Search for courses..." />
          </div>
          <Button variant="outline" className="h-12 rounded-xl border-2 px-4 gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <Button 
            key={cat} 
            variant={activeCategory === cat ? "default" : "outline"} 
            onClick={() => setActiveCategory(cat)}
            className={`rounded-xl h-10 px-6 font-medium ${activeCategory === cat ? 'skillswap-gradient border-none text-primary-foreground' : ''}`}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {allCourses.filter(c => activeCategory === "All" || c.category === activeCategory).map((course) => (
          <Link href={`/courses/${course.id}`} key={course.id}>
            <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all h-full flex flex-col rounded-[2rem]">
              <div className="relative h-56 w-full overflow-hidden">
                <Image src={course.image} alt={course.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 text-foreground backdrop-blur-sm border-none shadow-md font-bold px-3 py-1">
                    {course.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6 flex-grow flex flex-col gap-3">
                <h3 className="text-lg font-headline font-bold line-clamp-2 leading-tight min-h-[3rem] group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground">by {course.teacher}</p>
                
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm font-bold text-yellow-700">{course.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Users className="h-3 w-3" /> {course.students} enrolled
                  </span>
                </div>

                <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
                  <span className="text-2xl font-bold">${course.price}</span>
                  <Button size="sm" className="rounded-xl bg-secondary hover:bg-secondary/80 text-secondary-foreground font-bold px-6 h-10">
                    Enroll
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
