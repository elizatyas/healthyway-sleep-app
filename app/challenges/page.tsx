'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, CheckCircle2, Circle, Trophy, Flame, Target } from 'lucide-react'
import Link from 'next/link'

interface Challenge {
  id: string
  title: string
  description: string
  category: 'daily' | 'weekly' | 'monthly'
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  completed: boolean
  daysCompleted?: number
  icon: string
}

const difficultyColors = {
  easy: 'bg-green-100 text-green-700 border-green-300 dark:bg-green-950 dark:text-green-400 dark:border-green-800',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-950 dark:text-yellow-400 dark:border-yellow-800',
  hard: 'bg-red-100 text-red-700 border-red-300 dark:bg-red-950 dark:text-red-400 dark:border-red-800',
}

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'Consistent Sleep Schedule',
      description: 'Go to bed and wake up at the same time for 7 days',
      category: 'weekly',
      difficulty: 'medium',
      points: 50,
      completed: false,
      daysCompleted: 3,
      icon: '🕐',
    },
    {
      id: '2',
      title: 'No Screens Before Bed',
      description: 'Avoid screens 1 hour before bedtime',
      category: 'daily',
      difficulty: 'easy',
      points: 10,
      completed: false,
      icon: '📵',
    },
    {
      id: '3',
      title: 'Gratitude Practice',
      description: 'Write 3 things you\'re grateful for before bed',
      category: 'daily',
      difficulty: 'easy',
      points: 15,
      completed: true,
      icon: '🙏',
    },
    {
      id: '4',
      title: 'Exercise Routine',
      description: 'Exercise for at least 30 minutes during the day',
      category: 'daily',
      difficulty: 'hard',
      points: 25,
      completed: false,
      icon: '🏃',
    },
    {
      id: '5',
      title: 'Cold Shower Challenge',
      description: 'Take a cold shower 2 hours before bed',
      category: 'weekly',
      difficulty: 'hard',
      points: 75,
      completed: false,
      icon: '🚿',
    },
    {
      id: '6',
      title: 'Sleep 8 Hours',
      description: 'Get 8 hours of sleep for 7 consecutive days',
      category: 'weekly',
      difficulty: 'medium',
      points: 60,
      completed: false,
      daysCompleted: 5,
      icon: '😴',
    },
    {
      id: '7',
      title: 'Meditation Session',
      description: 'Practice 10 minutes of meditation before bed',
      category: 'daily',
      difficulty: 'medium',
      points: 20,
      completed: false,
      icon: '🧘',
    },
    {
      id: '8',
      title: 'No Caffeine Challenge',
      description: 'Avoid caffeine after 2 PM for a week',
      category: 'weekly',
      difficulty: 'medium',
      points: 55,
      completed: false,
      icon: '☕',
    },
  ])

  const [totalPoints, setTotalPoints] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const points = challenges.filter(c => c.completed).reduce((sum, c) => sum + c.points, 0)
    setTotalPoints(points)
  }, [])

  const handleToggleChallenge = (id: string) => {
    setChallenges(challenges.map(challenge => {
      if (challenge.id === id) {
        const newCompleted = !challenge.completed
        if (newCompleted) {
          setTotalPoints(totalPoints + challenge.points)
        } else {
          setTotalPoints(totalPoints - challenge.points)
        }
        return { ...challenge, completed: newCompleted }
      }
      return challenge
    }))
  }

  const dailyChallenges = challenges.filter(c => c.category === 'daily')
  const weeklyChallenges = challenges.filter(c => c.category === 'weekly')
  const completedCount = challenges.filter(c => c.completed).length

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-4">
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Sleep Challenges</h1>
              <p className="text-sm text-muted-foreground">Build better sleep habits with daily challenges</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Points Earned</h3>
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <div className="text-3xl font-bold text-primary">{totalPoints}</div>
            <p className="text-xs text-muted-foreground mt-2">Total achievement points</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Completed</h3>
              <CheckCircle2 className="h-5 w-5 text-accent" />
            </div>
            <div className="text-3xl font-bold text-accent">{completedCount}</div>
            <p className="text-xs text-muted-foreground mt-2">of {challenges.length} challenges</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Current Streak</h3>
              <Flame className="h-5 w-5 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-orange-500">7</div>
            <p className="text-xs text-muted-foreground mt-2">days in a row</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-100/50 to-blue-100/30 dark:from-blue-950/30 dark:to-blue-950/20 border-blue-200/50 dark:border-blue-800/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground/70">Level</h3>
              <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">Gold</div>
            <p className="text-xs text-muted-foreground mt-2">You\'re doing great!</p>
          </Card>
        </div>

        {/* Daily Challenges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Daily Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyChallenges.map(challenge => (
              <Card
                key={challenge.id}
                className={`p-6 cursor-pointer transition-all ${
                  challenge.completed
                    ? 'bg-green-50/50 dark:bg-green-950/20 border-green-200/50 dark:border-green-800/50'
                    : 'bg-card/50 border-border/50 hover:border-primary/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => handleToggleChallenge(challenge.id)}
                    className="flex-shrink-0 mt-1"
                  >
                    {challenge.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground flex items-center gap-2">
                          <span className="text-xl">{challenge.icon}</span>
                          {challenge.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{challenge.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${difficultyColors[challenge.difficulty]}`}>
                        {challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1)}
                      </span>
                      <span className="text-sm font-semibold text-primary flex items-center gap-1">
                        <Trophy className="h-4 w-4" />
                        {challenge.points} pts
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Challenges */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Weekly Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weeklyChallenges.map(challenge => (
              <Card
                key={challenge.id}
                className={`p-6 cursor-pointer transition-all ${
                  challenge.completed
                    ? 'bg-green-50/50 dark:bg-green-950/20 border-green-200/50 dark:border-green-800/50'
                    : 'bg-card/50 border-border/50 hover:border-primary/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => handleToggleChallenge(challenge.id)}
                    className="flex-shrink-0 mt-1"
                  >
                    {challenge.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-foreground flex items-center gap-2">
                          <span className="text-xl">{challenge.icon}</span>
                          {challenge.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{challenge.description}</p>
                      </div>
                    </div>

                    {challenge.daysCompleted && !challenge.completed && (
                      <div className="mt-3 mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground">Progress</span>
                          <span className="text-xs font-semibold text-primary">{challenge.daysCompleted}/7 days</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${(challenge.daysCompleted / 7) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3 mt-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${difficultyColors[challenge.difficulty]}`}>
                        {challenge.difficulty.charAt(0).toUpperCase() + challenge.difficulty.slice(1)}
                      </span>
                      <span className="text-sm font-semibold text-primary flex items-center gap-1">
                        <Trophy className="h-4 w-4" />
                        {challenge.points} pts
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
