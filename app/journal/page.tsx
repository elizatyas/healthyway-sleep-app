'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Heart, Plus, Trash2, Calendar } from 'lucide-react'
import Link from 'next/link'
import { Textarea } from '@/components/ui/textarea'

interface JournalEntry {
  id: string
  date: string
  gratitudeItems: string[]
  mood: 'happy' | 'calm' | 'grateful' | 'peaceful'
  notes: string
  createdAt: Date
}

const moodEmojis = {
  happy: '😊',
  calm: '😌',
  grateful: '🙏',
  peaceful: '😴',
}

const moodColors = {
  happy: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  calm: 'bg-blue-100 text-blue-700 border-blue-300',
  grateful: 'bg-pink-100 text-pink-700 border-pink-300',
  peaceful: 'bg-purple-100 text-purple-700 border-purple-300',
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [gratitudeInput, setGratitudeInput] = useState('')
  const [selectedMood, setSelectedMood] = useState<'happy' | 'calm' | 'grateful' | 'peaceful'>('peaceful')
  const [notes, setNotes] = useState('')
  const [currentGratitudes, setCurrentGratitudes] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load sample entries
    setEntries([
      {
        id: '1',
        date: new Date().toLocaleDateString(),
        gratitudeItems: ['Good sleep last night', 'Supportive friends', 'Morning coffee'],
        mood: 'grateful',
        notes: 'Had a peaceful night and woke up feeling refreshed.',
        createdAt: new Date(Date.now() - 86400000),
      },
      {
        id: '2',
        date: new Date(Date.now() - 86400000).toLocaleDateString(),
        gratitudeItems: ['Health', 'Family', 'Comfortable bed'],
        mood: 'peaceful',
        notes: 'Enjoyed a relaxing evening routine.',
        createdAt: new Date(Date.now() - 172800000),
      },
    ])
  }, [])

  const handleAddGratitude = () => {
    if (gratitudeInput.trim()) {
      setCurrentGratitudes([...currentGratitudes, gratitudeInput])
      setGratitudeInput('')
    }
  }

  const handleRemoveGratitude = (index: number) => {
    setCurrentGratitudes(currentGratitudes.filter((_, i) => i !== index))
  }

  const handleSaveEntry = () => {
    if (currentGratitudes.length === 0) {
      alert('Please add at least one gratitude item')
      return
    }

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      gratitudeItems: currentGratitudes,
      mood: selectedMood,
      notes: notes,
      createdAt: new Date(),
    }

    setEntries([newEntry, ...entries])
    setCurrentGratitudes([])
    setNotes('')
    setSelectedMood('peaceful')
  }

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id))
  }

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
              <h1 className="text-2xl font-bold text-foreground">Gratitude Journal</h1>
              <p className="text-sm text-muted-foreground">Track your feelings and gratitude</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* New Entry Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 bg-gradient-to-br from-rose-50/50 to-rose-50/30 dark:from-rose-950/20 dark:to-rose-950/10 border-rose-200 dark:border-rose-800">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500" />
                Today's Entry
              </h2>

              <div className="space-y-4">
                {/* Mood Selector */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">How are you feeling?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(moodEmojis) as Array<'happy' | 'calm' | 'grateful' | 'peaceful'>).map(mood => (
                      <button
                        key={mood}
                        onClick={() => setSelectedMood(mood)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          selectedMood === mood
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-card hover:border-primary/50'
                        }`}
                      >
                        <div className="text-2xl mb-1">{moodEmojis[mood]}</div>
                        <div className="text-xs font-medium capitalize text-foreground">{mood}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gratitude Items */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">What are you grateful for?</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add something..."
                      value={gratitudeInput}
                      onChange={(e) => setGratitudeInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddGratitude()}
                      className="text-sm"
                    />
                    <Button
                      onClick={handleAddGratitude}
                      size="icon"
                      className="flex-shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Gratitude List */}
                  <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                    {currentGratitudes.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-card p-3 rounded-lg border border-border/50 group"
                      >
                        <span className="text-sm text-foreground">{item}</span>
                        <button
                          onClick={() => handleRemoveGratitude(idx)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Additional notes</label>
                  <Textarea
                    placeholder="How was your sleep preparation today?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="resize-none h-24 text-sm"
                  />
                </div>

                <Button
                  onClick={handleSaveEntry}
                  className="w-full"
                  disabled={currentGratitudes.length === 0}
                >
                  Save Entry
                </Button>
              </div>
            </Card>
          </div>

          {/* Past Entries */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Your Entries</h2>
              <span className="text-sm text-muted-foreground">{entries.length} entries</span>
            </div>

            <div className="space-y-4">
              {entries.length === 0 ? (
                <Card className="p-12 text-center">
                  <Heart className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">No entries yet. Start by adding today's gratitude!</p>
                </Card>
              ) : (
                entries.map((entry) => (
                  <Card
                    key={entry.id}
                    className="p-6 bg-card/50 border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{entry.date}</p>
                          <p className="text-xs text-muted-foreground">
                            {entry.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{moodEmojis[entry.mood]}</div>
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="opacity-0 hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-5 w-5 text-destructive" />
                        </button>
                      </div>
                    </div>

                    {/* Gratitude Items */}
                    <div className="mb-4">
                      <p className="text-sm font-medium text-foreground mb-3">Gratitude:</p>
                      <ul className="space-y-2">
                        {entry.gratitudeItems.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Notes */}
                    {entry.notes && (
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Notes:</p>
                        <p className="text-sm text-muted-foreground italic">{entry.notes}</p>
                      </div>
                    )}
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
