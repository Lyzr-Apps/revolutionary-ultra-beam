'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Filter, Zap, TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

interface ContentLibraryScreenProps {
  selectedBlog: any
  onSelectBlog: (blog: any) => void
  onRepurpose: (blog: any) => void
  onBack: () => void
}

const mockLibrary = [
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
    status: 'approved',
  },
  {
    id: 4,
    title: 'Email Marketing Best Practices',
    excerpt: 'Maximize engagement and conversions with effective email marketing strategies...',
    seoScore: 88,
    createdAt: '2024-11-05',
    platforms: [],
    status: 'draft',
  },
]

export default function ContentLibraryScreen({
  selectedBlog,
  onSelectBlog,
  onRepurpose,
  onBack,
}: ContentLibraryScreenProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [repurposingId, setRepurposingId] = useState<number | null>(null)

  const filteredBlogs = mockLibrary.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || blog.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleRepurpose = async (blog: any) => {
    setRepurposingId(blog.id)
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Create platform-specific versions of this blog post. Blog title: "${blog.title}". Blog content summary: ${blog.excerpt}. Generate 4 versions in JSON format: 1) twitter_thread with tweet_count and tweets array, 2) linkedin_post with professional formatting, 3) reddit_post with community-appropriate tone, 4) newsletter with email-optimized content. Include character counts for each.`,
          agent_id: '68fd263d71c6b27d6c8eb80f',
        }),
      })

      const data = await response.json()
      if (data.success) {
        const repurposed = typeof data.response === 'string' ? JSON.parse(data.response) : data.response
        onRepurpose({
          ...blog,
          repurposed: {
            twitter: repurposed.twitter_thread || repurposed.result?.twitter_thread,
            linkedin: repurposed.linkedin_post || repurposed.result?.linkedin_post,
            reddit: repurposed.reddit_post || repurposed.result?.reddit_post,
            newsletter: repurposed.newsletter || repurposed.result?.newsletter,
          },
        })
      }
    } catch (error) {
      console.error('Error repurposing blog:', error)
    } finally {
      setRepurposingId(null)
    }
  }

  if (selectedBlog && !repurposingId) {
    return (
      <div>
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Library
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">{selectedBlog.title}</CardTitle>
                <CardDescription className="text-gray-400 mt-2">{selectedBlog.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-invert max-w-none text-gray-300">
                  <p className="text-sm leading-relaxed">{selectedBlog.excerpt}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  SEO Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-indigo-400">{selectedBlog.seoScore}</div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full"
                    style={{ width: `${selectedBlog.seoScore}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Status</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge
                  className={
                    selectedBlog.status === 'published'
                      ? 'bg-green-500/10 text-green-400 border-green-500/30'
                      : selectedBlog.status === 'approved'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                        : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                  }
                >
                  {selectedBlog.status.charAt(0).toUpperCase() + selectedBlog.status.slice(1)}
                </Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Published Platforms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {selectedBlog.platforms.length > 0 ? (
                  selectedBlog.platforms.map((platform: string) => (
                    <Badge
                      key={platform}
                      variant="outline"
                      className="bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                    >
                      {platform.charAt(0).toUpperCase() + platform.slice(1)}
                    </Badge>
                  ))
                ) : (
                  <p className="text-xs text-gray-400">Not yet published</p>
                )}
              </CardContent>
            </Card>

            {selectedBlog.status === 'approved' && (
              <Button
                onClick={() => handleRepurpose(selectedBlog)}
                className="w-full bg-indigo-600 hover:bg-indigo-700"
              >
                <Zap className="w-4 h-4 mr-2" />
                Repurpose Content
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-4">Content Library</h1>
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500 pl-10"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'published', 'approved', 'draft'].map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStatusFilter(status)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredBlogs.map((blog) => (
          <Card
            key={blog.id}
            className="bg-slate-800/50 border-slate-700 hover:border-slate-600 cursor-pointer transition-colors"
            onClick={() => onSelectBlog(blog)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">{blog.title}</h3>
                  <p className="text-sm text-gray-400 mb-3 line-clamp-2">{blog.excerpt}</p>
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
                    {blog.status === 'approved' && (
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Ready to Repurpose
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
  )
}
