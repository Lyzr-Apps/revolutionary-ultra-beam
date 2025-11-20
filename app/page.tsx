'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle2, Clock, Zap, PieChart, Settings, Plus, Search, Filter } from 'lucide-react'
import DashboardScreen from '@/components/screens/DashboardScreen'
import BlogCreationScreen from '@/components/screens/BlogCreationScreen'
import ContentLibraryScreen from '@/components/screens/ContentLibraryScreen'
import MultiPlatformReviewScreen from '@/components/screens/MultiPlatformReviewScreen'
import SettingsScreen from '@/components/screens/SettingsScreen'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedBlog, setSelectedBlog] = useState<any>(null)
  const [showBlogCreation, setShowBlogCreation] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold text-white">ContentFlow</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('dashboard')}
                className="text-sm"
              >
                Dashboard
              </Button>
              <Button
                variant={activeTab === 'library' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('library')}
                className="text-sm"
              >
                Content Library
              </Button>
              <Button
                variant={activeTab === 'analytics' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('analytics')}
                className="text-sm"
              >
                Analytics
              </Button>
              <Button
                variant={activeTab === 'settings' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab('settings')}
                className="text-sm"
              >
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {activeTab === 'dashboard' && (
              <DashboardScreen
                onCreateBlog={() => setActiveTab('blog-creation')}
                onSelectBlog={(blog) => {
                  setSelectedBlog(blog)
                  setActiveTab('library')
                }}
              />
            )}

            {activeTab === 'blog-creation' && (
              <BlogCreationScreen
                onBack={() => setActiveTab('dashboard')}
                onBlogCreated={(blog) => {
                  setSelectedBlog(blog)
                  setActiveTab('library')
                }}
              />
            )}

            {activeTab === 'library' && (
              <ContentLibraryScreen
                selectedBlog={selectedBlog}
                onSelectBlog={setSelectedBlog}
                onRepurpose={(blog) => {
                  setSelectedBlog(blog)
                  setActiveTab('review')
                }}
                onBack={() => {
                  setSelectedBlog(null)
                  setActiveTab('dashboard')
                }}
              />
            )}

            {activeTab === 'review' && selectedBlog && (
              <MultiPlatformReviewScreen
                blog={selectedBlog}
                onBack={() => setActiveTab('library')}
              />
            )}

            {activeTab === 'analytics' && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">Analytics</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-300">Total Blogs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">24</div>
                      <p className="text-xs text-gray-400 mt-1">All-time</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-300">Posts Published</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">89</div>
                      <p className="text-xs text-gray-400 mt-1">Across platforms</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-300">This Month Reach</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">45K</div>
                      <p className="text-xs text-gray-400 mt-1">Estimated</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-gray-300">Avg Engagement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">12.4%</div>
                      <p className="text-xs text-gray-400 mt-1">Cross-platform</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'settings' && <SettingsScreen />}
          </div>
        </div>
      </div>
    </div>
  )
}
