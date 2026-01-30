'use client'

import React from "react"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Send, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { ScrollArea } from '@/components/ui/scroll-area'

interface Message {
  id: string
  type: 'user' | 'coach'
  content: string
  timestamp: Date
}

const sleepCoachResponses: Record<string, string> = {
  'sleep quality': 'To improve your sleep quality, try establishing a consistent sleep schedule. Go to bed and wake up at the same time every day, even on weekends. This helps regulate your body\'s internal clock.',
  'difficulty falling asleep': 'Try these techniques: 1) Create a relaxing bedtime routine 2) Keep your bedroom cool and dark 3) Avoid screens 30 minutes before bed 4) Try deep breathing exercises 5) Consider meditation or progressive muscle relaxation.',
  'caffeine': 'Avoid caffeine 6-8 hours before bedtime. Caffeine has a half-life of 5-6 hours, meaning half of it is still in your system after that time. Try switching to herbal tea in the afternoon.',
  'exercise': 'Regular exercise improves sleep quality! Aim for 30 minutes of moderate activity daily, but try to finish exercising at least 3 hours before bedtime. Morning or afternoon exercise works best.',
  'stress': 'Stress can significantly impact sleep. Try these relaxation techniques: journaling, meditation, yoga, or deep breathing exercises. Also consider setting aside 30 minutes before bed to wind down.',
  'sleep tracker': 'Using a sleep tracker can help you understand your sleep patterns. Tracking helps identify what affects your sleep quality and allows you to make data-driven improvements.',
  'bedtime routine': 'A consistent bedtime routine signals your body it\'s time to sleep. Include relaxing activities like reading, gentle stretching, or listening to calm music. Keep it consistent every night.',
  'default': 'That\'s a great question about sleep! Based on sleep science, consistent sleep schedules, a cool dark environment, and stress management are key factors. Would you like tips on any specific aspect?'
}

function getCoachResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()
  
  for (const [key, response] of Object.entries(sleepCoachResponses)) {
    if (lowerMessage.includes(key)) {
      return response
    }
  }
  
  return sleepCoachResponses.default
}

export default function SleepCoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'coach',
      content: 'Hello! I\'m your AI Sleep Coach. I\'m here to help you improve your sleep quality with personalized guidance and tips. What would you like to know about sleep?',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!inputValue.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate coach thinking time
    await new Promise(resolve => setTimeout(resolve, 800))

    // Add coach response
    const coachMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'coach',
      content: getCoachResponse(inputValue),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, coachMessage])
    setIsLoading(false)
  }

  const suggestedTopics = [
    'How to improve sleep quality?',
    'Tips for falling asleep faster',
    'Should I exercise before bed?',
    'How does caffeine affect sleep?',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-4">
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI Sleep Coach</h1>
              <p className="text-sm text-muted-foreground">Personalized sleep guidance</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <Card className="h-[600px] flex flex-col bg-card/50 border-border/50">
          {/* Messages Area */}
          <ScrollArea className="flex-1 p-6 space-y-4">
            <div ref={scrollAreaRef} className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary/30 text-foreground border border-secondary/50'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-secondary/30 text-foreground border border-secondary/50 px-4 py-3 rounded-lg">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-border/50 p-4 space-y-4">
            {messages.length <= 1 && !isLoading && (
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground font-medium">Suggested topics:</p>
                <div className="grid grid-cols-2 gap-2">
                  {suggestedTopics.map((topic, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      size="sm"
                      className="text-xs h-auto py-2 justify-start bg-transparent"
                      onClick={() => {
                        setInputValue(topic)
                      }}
                    >
                      {topic}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                placeholder="Ask me about sleep..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                size="icon"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
          </div>
        </Card>

        {/* Sleep Tips Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Sleep Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Consistent Schedule',
                description: 'Go to bed and wake up at the same time every day to regulate your body clock.',
              },
              {
                title: 'Cool Environment',
                description: 'Keep your bedroom cool (65-68°F) and dark for optimal sleep conditions.',
              },
              {
                title: 'No Screens Before Bed',
                description: 'Avoid screens 30 minutes before bedtime to reduce blue light exposure.',
              },
              {
                title: 'Regular Exercise',
                description: 'Exercise regularly, but not too close to bedtime (at least 3 hours before).',
              },
            ].map((tip, idx) => (
              <Card key={idx} className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
                <h3 className="font-semibold text-foreground mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground">{tip.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
