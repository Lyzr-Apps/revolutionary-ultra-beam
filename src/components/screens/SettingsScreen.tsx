'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CheckCircle2, AlertCircle, Settings, Lock, Mail, Zap } from 'lucide-react'

export default function SettingsScreen() {
  const [activeTab, setActiveTab] = useState<'integrations' | 'preferences' | 'team'>('integrations')
  const [brandVoice, setBrandVoice] = useState('Professional and educational tone focused on providing value and insights')
  const [defaultTone, setDefaultTone] = useState('professional')

  const [integrations] = useState({
    twitter: { connected: true, handle: '@ContentFlowAI', lastSync: '2 hours ago' },
    linkedin: { connected: true, company: 'ContentFlow Inc', lastSync: '1 hour ago' },
    reddit: { connected: false, subreddit: null, lastSync: null },
    newsletter: { connected: true, provider: 'SendGrid', lastSync: '30 minutes ago' },
  })

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>

      <div className="flex gap-4 mb-6">
        <Button
          variant={activeTab === 'integrations' ? 'default' : 'outline'}
          onClick={() => setActiveTab('integrations')}
        >
          <Zap className="w-4 h-4 mr-2" />
          Integrations
        </Button>
        <Button
          variant={activeTab === 'preferences' ? 'default' : 'outline'}
          onClick={() => setActiveTab('preferences')}
        >
          <Settings className="w-4 h-4 mr-2" />
          Preferences
        </Button>
        <Button
          variant={activeTab === 'team' ? 'default' : 'outline'}
          onClick={() => setActiveTab('team')}
        >
          <Lock className="w-4 h-4 mr-2" />
          Team
        </Button>
      </div>

      {activeTab === 'integrations' && (
        <div className="space-y-4">
          {Object.entries(integrations).map(([platform, data]: [string, any]) => (
            <Card key={platform} className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white capitalize">{platform}</h3>
                      {data.connected ? (
                        <Badge className="bg-green-500/10 text-green-400 border-green-500/30">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Connected
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Not Connected
                        </Badge>
                      )}
                    </div>

                    {data.connected ? (
                      <div className="space-y-1 text-sm text-gray-400">
                        {data.handle && <p>Handle: {data.handle}</p>}
                        {data.company && <p>Company: {data.company}</p>}
                        {data.provider && <p>Provider: {data.provider}</p>}
                        {data.lastSync && <p>Last synced: {data.lastSync}</p>}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-400">Not yet set up</p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {data.connected ? (
                      <Button variant="outline" size="sm">
                        Disconnect
                      </Button>
                    ) : (
                      <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                        Connect Account
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className="space-y-4 max-w-2xl">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Content Preferences</CardTitle>
              <CardDescription className="text-gray-400">Configure your default content settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Default Blog Tone</label>
                <Select value={defaultTone} onValueChange={setDefaultTone}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="educational">Educational</SelectItem>
                    <SelectItem value="persuasive">Persuasive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Brand Voice Guidelines</label>
                <Textarea
                  placeholder="Describe your brand voice, tone, and writing style..."
                  value={brandVoice}
                  onChange={(e) => setBrandVoice(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500 h-32"
                />
                <p className="text-xs text-gray-400 mt-2">These guidelines will be used to optimize all generated content</p>
              </div>

              <Button className="bg-indigo-600 hover:bg-indigo-700">Save Preferences</Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'team' && (
        <div className="space-y-4 max-w-2xl">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Team Members</CardTitle>
              <CardDescription className="text-gray-400">Manage your team and permissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  { name: 'You', email: 'you@example.com', role: 'Admin' },
                  { name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Editor' },
                  { name: 'Mike Chen', email: 'mike@example.com', role: 'Viewer' },
                ].map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg border border-slate-600">
                    <div>
                      <p className="text-sm font-medium text-white">{member.name}</p>
                      <p className="text-xs text-gray-400">{member.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="bg-slate-600/30 text-gray-300 border-slate-500/30">
                        {member.role}
                      </Badge>
                      {member.role !== 'Admin' && (
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 mt-4">Add Team Member</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
