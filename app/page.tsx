'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Moon, Star, Brain, Sparkles, Heart, Target, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Dashboard() {
  const [sleepScore, setSleepScore] = useState(0)
  const [streakDays, setStreakDays] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Simulate sleep data
    setSleepScore(Math.floor(Math.random() * 40) + 60)
    setStreakDays(Math.floor(Math.random() * 15) + 1)
  }, [])

  const features = [
    {
      icon: Brain,
      title: 'AI Sleep Coach',
      description: 'Personalized sleep coaching powered by AI to improve your sleep quality',
      color: 'text-blue-500',
      href: '/sleep-coach',
    },
    {
      icon: Sparkles,
      title: 'Smart Ambiance',
      description: 'Control lighting, sounds, and temperature for optimal sleep environment',
      color: 'text-purple-500',
      href: '/ambiance',
    },
    {
      icon: Heart,
      title: 'Gratitude Journal',
      description: 'Track your emotions and practice gratitude before bedtime',
      color: 'text-rose-500',
      href: '/journal',
    },
    {
      icon: Target,
      title: 'Sleep Challenges',
      description: 'Complete daily challenges to build better sleep habits',
      color: 'text-amber-500',
      href: '/challenges',
    },
  ]

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Moon className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Tidur Nyenyak</h1>
            </div>
            <nav className="flex gap-4">
              <Button variant="ghost" asChild>
                <Link href="/profile">Profile</Link>
              </Button>
              <Button asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Welcome to <span className="text-primary">Tidur Nyenyak</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Your personal sleep wellness companion. Improve your sleep quality with AI-powered coaching, smart home integration, and daily challenges.
          </p>
        </div>

        {/* Sleep Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Sleep Score</h3>
              <Star className="h-5 w-5 text-primary fill-primary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">{sleepScore}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Based on your sleep patterns</p>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Current Streak</h3>
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-accent">{streakDays}</span>
              <span className="text-sm text-muted-foreground">days</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Keep up the great work!</p>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Last Night</h3>
              <Clock className="h-5 w-5 text-secondary" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-secondary">7.5</span>
              <span className="text-sm text-muted-foreground">hours</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Good quality sleep</p>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Link key={idx} href={feature.href}>
                  <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all duration-200 cursor-pointer p-6 flex flex-col">
                    <div className={`${feature.color} mb-4`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground flex-grow">{feature.description}</p>
                    <Button variant="ghost" className="mt-4 w-full justify-start p-0 h-auto text-primary hover:text-primary hover:bg-transparent">
                      Explore →
                    </Button>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 border border-primary/30 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">Start Your Sleep Journey Today</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who have improved their sleep quality with Tidur Nyenyak. Get personalized insights and achieve better rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/sleep-coach">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/features">Learn More</Link>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-secondary/5 mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Moon className="h-6 w-6 text-primary" />
                <span className="font-bold text-foreground">Tidur Nyenyak</span>
              </div>
              <p className="text-sm text-muted-foreground">Sleep better, live better.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/sleep-coach" className="text-sm text-muted-foreground hover:text-foreground">Sleep Coach</Link></li>
                <li><Link href="/journal" className="text-sm text-muted-foreground hover:text-foreground">Journal</Link></li>
                <li><Link href="/challenges" className="text-sm text-muted-foreground hover:text-foreground">Challenges</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">About</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Blog</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-foreground">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2024 Tidur Nyenyak. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
