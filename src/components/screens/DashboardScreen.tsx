'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

interface DashboardScreenProps {
  onCreateBlog: () => void
  onSelectBlog: (blog: any) => void
}

const mockBlogs = [
  {
    id: 1,
    title: 'The Future of AI in Content Marketing',
    excerpt: 'Exploring how artificial intelligence is revolutionizing the way brands create and distribute content...',
    seoScore: 85,
    createdAt: '2024-11-18',
    platforms: ['twitter', 'linkedin'],
    status: 'published',
  },
  {
    id: 2,
    title: 'SEO Best Practices for 2024',
    excerpt: 'A comprehensive guide to optimizing your website for search engines in the modern era...',
    seoScore: 92,
    createdAt: '2024-11-15',
    platforms: ['twitter', 'linkedin', 'reddit'],
    status: 'published',
  },
  {
    id: 3,
    title: 'Social Media Strategy Guide',
    excerpt: 'Building an effective social media presence across multiple platforms...',
    seoScore: 78,
    createdAt: '2024-11-10',
    platforms: [],
    status: 'draft',
  },
]

export default function DashboardScreen({ onCreateBlog, onSelectBlog }: DashboardScreenProps) {
  return (
    <div>
      {/* Hero Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Welcome to ContentFlow</h1>
          <p className="text-indigo-100 mb-6">Create SEO-optimized blogs and automatically repurpose them across all platforms</p>
          <Button
            size="lg"
            className="bg-white text-indigo-600 hover:bg-gray-100"
            onClick={onCreateBlog}
          >
            <Plus className="w-5 h-5 mr-2" />
            Create New Blog
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Total Blogs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">24</div>
            <p className="text-xs text-gray-400 mt-1">Created</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Posts Published</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">89</div>
            <p className="text-xs text-gray-400 mt-1">All platforms</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-300">Avg SEO Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">85</div>
            <p className="text-xs text-gray-400 mt-1">Out of 100</p>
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
      </div>

      {/* Recent Content */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Recent Content</h2>
        <div className="space-y-3">
          {mockBlogs.map((blog) => (
            <Card
              key={blog.id}
              className="bg-slate-800/50 border-slate-700 hover:border-slate-600 cursor-pointer transition-colors"
              onClick={() => onSelectBlog(blog)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2">{blog.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{blog.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {blog.createdAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        SEO: {blog.seoScore}
                      </span>
                      {blog.status === 'published' && (
                        <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Published
                        </Badge>
                      )}
                      {blog.status === 'draft' && (
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/30">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Draft
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1 ml-4">
                    {['twitter', 'linkedin', 'reddit', 'newsletter'].map((platform) => (
                      <div
                        key={platform}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          blog.platforms.includes(platform)
                            ? 'bg-indigo-600/30 text-indigo-400 border border-indigo-600/50'
                            : 'bg-slate-700/50 text-gray-600 border border-slate-600/50'
                        }`}
                      >
                        {platform[0].toUpperCase()}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
