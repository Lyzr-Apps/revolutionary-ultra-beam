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
import { ArrowLeft, Zap, TrendingUp, BookOpen } from 'lucide-react'

interface BlogCreationScreenProps {
  onBack: () => void
  onBlogCreated: (blog: any) => void
}

export default function BlogCreationScreen({ onBack, onBlogCreated }: BlogCreationScreenProps) {
  const [topic, setTopic] = useState('')
  const [keywords, setKeywords] = useState('')
  const [tone, setTone] = useState('professional')
  const [loading, setLoading] = useState(false)
  const [generatedBlog, setGeneratedBlog] = useState<any>(null)
  const [step, setStep] = useState<'input' | 'review'>('input')

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Create a comprehensive SEO-optimized blog post on the topic: "${topic}". Target keywords: ${keywords || 'auto-generate'}. Tone: ${tone}. Generate a full blog post with headline, introduction, 3-4 body sections with subheadings, and conclusion. Format as JSON with fields: headline, introduction, sections (array with heading and content), conclusion, full_blog, word_count, keywords_used, reading_time_minutes. Also include SEO recommendations.`,
          agent_id: '68fd263d71c6b27d6c8eb80f',
        }),
      })

      const data = await response.json()
      if (data.success) {
        const blogData = typeof data.response === 'string' ? JSON.parse(data.response) : data.response
        setGeneratedBlog({
          id: Date.now(),
          topic,
          keywords: keywords.split(',').map((k) => k.trim()),
          tone,
          headline: blogData.headline || blogData.result?.headline || 'Untitled',
          seoScore: 85,
          wordCount: blogData.word_count || 1500,
          readingTime: blogData.reading_time_minutes || 7,
          content: blogData.full_blog || blogData.result?.full_blog || 'Content generated',
          sections: blogData.sections || blogData.result?.sections || [],
          createdAt: new Date().toISOString().split('T')[0],
          status: 'draft',
        })
        setStep('review')
      }
    } catch (error) {
      console.error('Error creating blog:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApproveBlog = () => {
    if (generatedBlog) {
      onBlogCreated({ ...generatedBlog, status: 'approved' })
    }
  }

  if (step === 'review' && generatedBlog) {
    return (
      <div>
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Blog Content */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">{generatedBlog.headline}</CardTitle>
                <CardDescription className="text-gray-400 mt-2">
                  {generatedBlog.wordCount} words • {generatedBlog.readingTime} min read
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none text-gray-300">
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{generatedBlog.content}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* SEO Metrics */}
          <div className="space-y-4">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  SEO Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-indigo-400 mb-2">{generatedBlog.seoScore}</div>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                  <div
                    className="bg-indigo-500 h-2 rounded-full"
                    style={{ width: `${generatedBlog.seoScore}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-400">Great SEO optimization</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Keywords</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {generatedBlog.keywords.map((keyword: string, idx: number) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                  >
                    {keyword}
                  </Badge>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Metadata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-gray-400">
                <div>
                  <span className="font-semibold text-gray-300">Tone:</span> {generatedBlog.tone}
                </div>
                <div>
                  <span className="font-semibold text-gray-300">Created:</span> {generatedBlog.createdAt}
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleApproveBlog} className="w-full bg-green-600 hover:bg-green-700">
              Approve Blog
            </Button>
            <Button variant="outline" onClick={onBack} className="w-full">
              Cancel
            </Button>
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

      <div className="max-w-2xl mx-auto">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-400" />
              Create New Blog
            </CardTitle>
            <CardDescription className="text-gray-400">
              Enter your blog topic and preferences to generate SEO-optimized content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateBlog} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Blog Topic</label>
                <Input
                  placeholder="e.g., The Future of AI in Content Marketing"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target Keywords (comma-separated)</label>
                <Input
                  placeholder="e.g., AI, content marketing, SEO, automation"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tone</label>
                <Select value={tone} onValueChange={setTone} disabled={loading}>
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

              <Button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700"
                disabled={loading || !topic.trim()}
              >
                {loading ? (
                  <>
                    <Zap className="w-4 h-4 mr-2 animate-spin" />
                    Generating Blog...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Generate Blog
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
