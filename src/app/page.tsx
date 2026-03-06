import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Users, ArrowRight, Code, Layout, Languages, Megaphone, Camera, Video, MessageSquare, Briefcase } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const categories = [
  { icon: Code, title: "Coding", count: 124, color: "bg-blue-100" },
  { icon: Layout, title: "UI UX Design", count: 86, color: "bg-purple-100" },
  { icon: Languages, title: "Languages", count: 92, color: "bg-green-100" },
  { icon: Megaphone, title: "Marketing", count: 54, color: "bg-pink-100" },
  { icon: Camera, title: "Photography", count: 48, color: "bg-yellow-100" },
  { icon: Video, title: "Video Editing", count: 67, color: "bg-orange-100" },
  { icon: MessageSquare, title: "Public Speaking", count: 32, color: "bg-cyan-100" },
  { icon: Briefcase, title: "Business Skills", count: 75, color: "bg-indigo-100" },
];

const featuredCourses = [
  {
    id: "1",
    title: "Figma UI Design Basics",
    teacher: "Sarah Johnson",
    rating: 4.8,
    students: 1250,
    price: 15,
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    category: "Design"
  },
  {
    id: "2",
    title: "Python Programming for Beginners",
    teacher: "Michael Chen",
    rating: 4.9,
    students: 2100,
    price: 20,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    category: "Coding"
  },
  {
    id: "3",
    title: "English Communication Skills",
    teacher: "Elena Rodriguez",
    rating: 4.7,
    students: 850,
    price: 10,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    category: "Languages"
  },
  {
    id: "4",
    title: "Video Editing with Premiere Pro",
    teacher: "David Kim",
    rating: 4.6,
    students: 620,
    price: 25,
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    category: "Video"
  }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero')?.imageUrl;

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src={heroImage || null} 
            alt="Hero background" 
            fill 
            className="object-cover brightness-[0.85]"
            priority
            data-ai-hint="education student"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-2xl space-y-6">
            <Badge className="bg-primary/20 text-primary-foreground hover:bg-primary/30 text-sm py-1 px-4 mb-4">
              ✨ Student Powered Learning
            </Badge>
            <h1 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Swap Skills. Learn Anything. <span className="text-primary-foreground skillswap-gradient bg-clip-text text-transparent">Grow Together.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A student-powered learning platform where students teach coding, design, languages and practical skills. Join the community today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/explore">
                <Button size="lg" className="rounded-xl px-8 skillswap-gradient border-none text-primary-foreground shadow-lg hover:opacity-90" suppressHydrationWarning>
                  Explore Courses
                </Button>
              </Link>
              <Link href="/swap">
                <Button size="lg" variant="outline" className="rounded-xl px-8 border-2 glass-panel hover:bg-white/40" suppressHydrationWarning>
                  Find Skill Swap
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold">Browse Categories</h2>
            <p className="text-muted-foreground">Find what you want to learn from our diverse catalog.</p>
          </div>
          <Button variant="link" className="text-primary font-semibold flex items-center gap-1" suppressHydrationWarning>
            View all categories <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat, i) => (
            <Card key={i} className="group cursor-pointer border-none shadow-sm hover:shadow-md transition-all rounded-2xl overflow-hidden">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className={`${cat.color} w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <cat.icon className="h-6 w-6 text-foreground/80" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{cat.title}</h4>
                  <p className="text-xs text-muted-foreground">{cat.count} courses</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold">Featured Courses</h2>
            <p className="text-muted-foreground">Top-rated courses taught by talented students.</p>
          </div>
          <Link href="/explore">
            <Button variant="outline" className="rounded-xl border-2" suppressHydrationWarning>
              View all
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCourses.map((course) => (
            <Link href={`/courses/${course.id}`} key={course.id}>
              <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all h-full flex flex-col rounded-2xl">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={course.image} 
                    alt={course.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/90 text-foreground backdrop-blur-sm border-none shadow-sm">
                      {course.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5 flex-grow flex flex-col gap-2">
                  <h3 className="font-headline font-semibold line-clamp-2 leading-tight min-h-[3rem]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">by {course.teacher}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-sm font-bold text-yellow-500">{course.rating}</span>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 fill-current ${i >= Math.floor(course.rating) ? 'text-gray-200' : ''}`} />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">({course.students})</span>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-xl font-bold">${course.price}</span>
                    <Button size="sm" className="rounded-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground shadow-sm" suppressHydrationWarning>
                      Enroll Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Call to Action: Skill Swap */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="skillswap-gradient rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 flex-1 space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary-foreground leading-tight">
              Don't just pay, <br /><span className="text-accent">Exchange!</span>
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-lg mx-auto md:mx-0">
              Our unique Skill Swap feature allows you to trade your knowledge for someone else's. Teach UI Design, learn Python — for free!
            </p>
            <div className="pt-4">
              <Link href="/swap">
                <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-50 px-10 rounded-2xl font-bold shadow-xl" suppressHydrationWarning>
                  Try Skill Swap Now
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative z-10 flex-1 w-full max-w-md">
            <div className="glass-panel p-6 rounded-[2rem] shadow-2xl space-y-4 border-white/30">
              <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                <Avatar className="h-12 w-12 border-2 border-white">
                  <AvatarImage src="https://picsum.photos/seed/jane/100/100" />
                  <AvatarFallback>J</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold">Jane Doe</h4>
                  <p className="text-xs text-muted-foreground">Computer Science Major</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">Can Teach:</span>
                  <Badge variant="secondary">Python</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">Wants to Learn:</span>
                  <Badge variant="outline">UI Design</Badge>
                </div>
              </div>
              <Button className="w-full rounded-xl bg-primary text-primary-foreground mt-4" suppressHydrationWarning>Send Swap Request</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
