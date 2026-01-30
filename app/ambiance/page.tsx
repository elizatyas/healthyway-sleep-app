'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Lightbulb, Volume2, Thermometer, Moon, Wind } from 'lucide-react'
import Link from 'next/link'

interface AmbiantSetting {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  value: number
  min: number
  max: number
  unit: string
  color: string
}

export default function AmbiancePage() {
  const [settings, setSettings] = useState<AmbiantSetting[]>([
    {
      id: 'brightness',
      name: 'Brightness',
      icon: <Lightbulb className="h-6 w-6" />,
      description: 'Adjust lighting level',
      value: 30,
      min: 0,
      max: 100,
      unit: '%',
      color: 'text-yellow-500',
    },
    {
      id: 'temperature',
      name: 'Temperature',
      icon: <Thermometer className="h-6 w-6" />,
      description: 'Set room temperature',
      value: 67,
      min: 60,
      max: 75,
      unit: '°F',
      color: 'text-blue-500',
    },
    {
      id: 'sound',
      name: 'Sound Level',
      icon: <Volume2 className="h-6 w-6" />,
      description: 'Control white noise',
      value: 40,
      min: 0,
      max: 100,
      unit: '%',
      color: 'text-cyan-500',
    },
    {
      id: 'humidity',
      name: 'Humidity',
      icon: <Wind className="h-6 w-6" />,
      description: 'Adjust air humidity',
      value: 55,
      min: 30,
      max: 70,
      unit: '%',
      color: 'text-teal-500',
    },
  ])

  const [presets, setPresets] = useState([
    {
      id: 1,
      name: 'Relaxation',
      description: 'Soft lighting and calm sounds',
      settings: { brightness: 20, temperature: 68, sound: 35, humidity: 55 },
    },
    {
      id: 2,
      name: 'Deep Sleep',
      description: 'Dark and quiet environment',
      settings: { brightness: 5, temperature: 66, sound: 20, humidity: 60 },
    },
    {
      id: 3,
      name: 'Evening Wind Down',
      description: 'Soft warmth and gentle sounds',
      settings: { brightness: 15, temperature: 70, sound: 45, humidity: 55 },
    },
  ])

  const [soundOptions] = useState([
    { name: 'Rain', icon: '🌧️' },
    { name: 'Ocean Waves', icon: '🌊' },
    { name: 'Forest Sounds', icon: '🌲' },
    { name: 'White Noise', icon: '⚪' },
    { name: 'Meditation', icon: '🧘' },
    { name: 'Nature', icon: '🦗' },
  ])

  const [selectedSound, setSelectedSound] = useState('Rain')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSettingChange = (id: string, newValue: number) => {
    setSettings(settings.map(setting =>
      setting.id === id ? { ...setting, value: newValue } : setting
    ))
  }

  const applyPreset = (presetId: number) => {
    const preset = presets.find(p => p.id === presetId)
    if (preset) {
      setSettings(settings.map(setting => ({
        ...setting,
        value: preset.settings[setting.id as keyof typeof preset.settings] || setting.value,
      })))
    }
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
              <h1 className="text-2xl font-bold text-foreground">Smart Ambiance Control</h1>
              <p className="text-sm text-muted-foreground">Create your perfect sleep environment</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Presets Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Smart Presets</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {presets.map(preset => (
              <Card
                key={preset.id}
                className="p-6 cursor-pointer hover:border-primary/50 hover:shadow-lg transition-all bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20"
                onClick={() => applyPreset(preset.id)}
              >
                <Moon className="h-6 w-6 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{preset.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{preset.description}</p>
                <Button size="sm" className="w-full">Apply Preset</Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Sound Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Ambient Sounds</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {soundOptions.map(sound => (
              <button
                key={sound.name}
                onClick={() => setSelectedSound(sound.name)}
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedSound === sound.name
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <div className="text-2xl mb-2">{sound.icon}</div>
                <p className="text-xs font-medium text-foreground">{sound.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Grid */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Adjust Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {settings.map(setting => (
              <Card key={setting.id} className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={setting.color}>{setting.icon}</div>
                    <div>
                      <h3 className="font-semibold text-foreground">{setting.name}</h3>
                      <p className="text-xs text-muted-foreground">{setting.description}</p>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    {setting.value}<span className="text-sm">{setting.unit}</span>
                  </div>
                </div>

                {/* Slider */}
                <div className="space-y-2">
                  <input
                    type="range"
                    min={setting.min}
                    max={setting.max}
                    value={setting.value}
                    onChange={(e) => handleSettingChange(setting.id, parseInt(e.target.value))}
                    className="w-full h-2 bg-gradient-to-r from-muted to-muted-foreground/20 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${((setting.value - setting.min) / (setting.max - setting.min)) * 100}%, var(--color-muted-foreground) ${((setting.value - setting.min) / (setting.max - setting.min)) * 100}%, var(--color-muted-foreground) 100%)`
                    }}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{setting.min}{setting.unit}</span>
                    <span>{setting.max}{setting.unit}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sleep Tips */}
        <div className="mt-12 p-6 bg-gradient-to-r from-secondary/20 via-accent/20 to-secondary/20 rounded-lg border border-secondary/30">
          <h3 className="font-semibold text-foreground mb-4">Optimal Sleep Environment Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Keep bedroom temperature between 65-68°F (18-20°C)</li>
            <li>✓ Reduce light to less than 10% brightness 30 minutes before bed</li>
            <li>✓ Maintain humidity between 50-60% for comfort</li>
            <li>✓ Use white noise or nature sounds to mask external disturbances</li>
            <li>✓ Consistency is key - maintain the same settings every night</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
