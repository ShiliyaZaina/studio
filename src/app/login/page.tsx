
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Mail, Lock } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LoginPage() {
  const learningImg = PlaceHolderImages.find(img => img.id === 'learning')?.imageUrl;

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side */}
      <div className="flex-1 hidden md:flex relative bg-secondary overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 z-0">
          <Image 
            src={learningImg || ""} 
            alt="Learning Illustration" 
            fill 
            className="object-cover opacity-20"
            data-ai-hint="students learning"
          />
          <div className="absolute inset-0 skillswap-gradient opacity-10" />
        </div>
        
        <div className="relative z-10 max-w-lg text-center md:text-left space-y-8">
          <h1 className="text-5xl font-headline font-bold leading-tight">
            Learn Skills From Students Like You
          </h1>
          <p className="text-xl text-muted-foreground">
            SkillSwap helps students share knowledge and learn practical skills from their peers.
          </p>
          
          <ul className="space-y-4">
            {[
              "Affordable learning",
              "Students teaching students",
              "Real-world skills",
              "Earn while studying"
            ].map((point, i) => (
              <li key={i} className="flex items-center gap-3 text-lg font-medium">
                <CheckCircle2 className="text-primary h-6 w-6" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-3xl font-headline font-bold">Welcome Back</h2>
            <p className="text-muted-foreground">Login to continue your learning journey</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="name@college.edu" className="pl-10 h-12 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-sm font-medium text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl" />
                </div>
              </div>
            </div>

            <Button className="w-full h-12 rounded-xl skillswap-gradient text-primary-foreground font-bold shadow-lg hover:opacity-90">
              Login
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground font-medium">Or continue with</span>
            </div>
          </div>

          <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-medium flex gap-3">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground font-medium">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
