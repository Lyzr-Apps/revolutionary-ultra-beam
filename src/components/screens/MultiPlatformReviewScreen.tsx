'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, CheckCircle2, Send, AlertCircle } from 'lucide-react'

interface MultiPlatformReviewScreenProps {
  blog: any
  onBack: () => void
}

const defaultRepurposed = {
  twitter: {
    tweet_count: 8,
    tweets: [
      'Just published: "The Future of AI in Content Marketing" - Explore how artificial intelligence is revolutionizing the way brands create content 🧵',
      'AI is automating content ideation, allowing teams to focus on strategy and creativity...',
      'From personalized content to predictive analytics, AI tools are transforming how we engage audiences...',
      'The key is balancing automation with authentic human connection...',
      'Machine learning models can now optimize content performance in real-time...',
      'Early adopters are seeing 40% improvement in engagement metrics...',
      'The future isn\'t AI vs humans—it\'s humans empowered by AI...',
      'Read the full breakdown in our latest blog post. Link in bio.',
    ],
  },
  linkedin: {
    headline: 'The Future of AI in Content Marketing',
    body: 'Artificial intelligence is revolutionizing how brands create and distribute content. In our latest article, we explore the transformative impact of AI on content marketing strategy, from automated content ideation to predictive audience analysis. The brands that master this technology will have a significant competitive advantage.',
  },
  reddit: {
    title: 'The Future of AI in Content Marketing - Comprehensive Guide',
    body: 'Hi r/contentmarketing! I wanted to share insights from our latest research on AI in content marketing. We\'ve seen dramatic shifts in how leading brands are leveraging machine learning to optimize their content strategy...',
  },
  newsletter: {
    subject: 'AI is Transforming Content Marketing - Here\'s What You Need to Know',
    preview: 'Explore how artificial intelligence is revolutionizing the way brands create content...',
    body: 'Hello,\n\nContent marketing is evolving. Artificial intelligence is no longer a future consideration—it\'s a present reality transforming how brands create, optimize, and distribute content.\n\nIn our latest comprehensive guide, we explore the key ways AI is revolutionizing content marketing strategy...',
  },
}

export default function MultiPlatformReviewScreen({ blog, onBack }: MultiPlatformReviewScreenProps) {
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'reddit' | 'newsletter'>('twitter')
  const [publishingPlatform, setPublishingPlatform] = useState<string | null>(null)
  const [publishedPlatforms, setPublishedPlatforms] = useState<string[]>([])
  const [redditSubreddit, setRedditSubreddit] = useState('contentmarketing')
  const [newsletterList, setNewsletterList] = useState('all')
  const [repurposed] = useState(blog.repurposed || defaultRepurposed)

  const handlePublish = async (platform: string) => {
    setPublishingPlatform(platform)
    try {
      let message = ''
      if (platform === 'twitter') {
        message = `Post this Twitter thread to the account: ${JSON.stringify(repurposed.twitter.tweets)}`
      } else if (platform === 'linkedin') {
        message = `Post this LinkedIn post professionally: ${JSON.stringify(repurposed.linkedin)}`
      } else if (platform === 'reddit') {
        message = `Post this to r/${redditSubreddit}: ${JSON.stringify(repurposed.reddit)}`
      } else if (platform === 'newsletter') {
        message = `Send this newsletter to list "${newsletterList}": ${JSON.stringify(repurposed.newsletter)}`
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          agent_id: '68fd263d71c6b27d6c8eb80f',
        }),
      })

      const data = await response.json()
      if (data.success) {
        setPublishedPlatforms([...publishedPlatforms, platform])
      }
    } catch (error) {
      console.error('Error publishing:', error)
    } finally {
      setPublishingPlatform(null)
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'twitter':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30'
      case 'linkedin':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
      case 'reddit':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30'
      case 'newsletter':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30'
      default:
        return ''
    }
  }

  return (
    <div>
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Review & Publish</h1>
        <p className="text-gray-400">{blog.title}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        {['twitter', 'linkedin', 'reddit', 'newsletter'].map((platform) => (
          <Button
            key={platform}
            variant={activeTab === platform ? 'default' : 'outline'}
            className="justify-start"
            onClick={() => setActiveTab(platform as any)}
          >
            {publishedPlatforms.includes(platform) && <CheckCircle2 className="w-4 h-4 mr-2 text-green-400" />}
            {platform.charAt(0).toUpperCase() + platform.slice(1)}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="lg:col-span-2">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white capitalize">{activeTab} Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {activeTab === 'twitter' && (
                <div className="space-y-3">
                  {repurposed.twitter.tweets.map((tweet: string, idx: number) => (
                    <div key={idx} className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                      <p className="text-xs text-gray-400 mb-2">Tweet {idx + 1}/{repurposed.twitter.tweet_count}</p>
                      <p className="text-sm text-white">{tweet}</p>
                      <p className="text-xs text-gray-500 mt-2">{tweet.length} characters</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'linkedin' && (
                <div className="space-y-3">
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                    <h3 className="text-lg font-semibold text-white mb-3">{repurposed.linkedin.headline}</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{repurposed.linkedin.body}</p>
                    <p className="text-xs text-gray-500 mt-2">{repurposed.linkedin.body.length} characters</p>
                  </div>
                </div>
              )}

              {activeTab === 'reddit' && (
                <div className="space-y-3">
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                    <h3 className="font-semibold text-white mb-3">{repurposed.reddit.title}</h3>
                    <p className="text-sm text-gray-300 mb-2">{repurposed.reddit.body}</p>
                    <p className="text-xs text-gray-500">r/{redditSubreddit}</p>
                  </div>
                </div>
              )}

              {activeTab === 'newsletter' && (
                <div className="space-y-3">
                  <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                    <div className="mb-3 pb-3 border-b border-slate-600">
                      <p className="text-xs text-gray-400 mb-1">Subject Line:</p>
                      <p className="text-sm text-white font-semibold">{repurposed.newsletter.subject}</p>
                    </div>
                    <div className="mb-3 pb-3 border-b border-slate-600">
                      <p className="text-xs text-gray-400 mb-1">Preview Text:</p>
                      <p className="text-sm text-white">{repurposed.newsletter.preview}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Email Body:</p>
                      <p className="text-sm text-gray-300 whitespace-pre-line">{repurposed.newsletter.body}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          {activeTab === 'reddit' && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Subreddit</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="subreddit name"
                  value={redditSubreddit}
                  onChange={(e) => setRedditSubreddit(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-gray-500"
                />
              </CardContent>
            </Card>
          )}

          {activeTab === 'newsletter' && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-300">Send To</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={newsletterList} onValueChange={setNewsletterList}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subscribers</SelectItem>
                    <SelectItem value="engaged">Engaged Users</SelectItem>
                    <SelectItem value="premium">Premium Members</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-300">Status</CardTitle>
            </CardHeader>
            <CardContent>
              {publishedPlatforms.includes(activeTab) ? (
                <Badge className="bg-green-500/10 text-green-400 border-green-500/30 w-full justify-center">
                  <CheckCircle2 className="w-3 h-3 mr-2" />
                  Published
                </Badge>
              ) : (
                <Badge variant="outline" className={`w-full justify-center ${getPlatformColor(activeTab)}`}>
                  <AlertCircle className="w-3 h-3 mr-2" />
                  Ready to Publish
                </Badge>
              )}
            </CardContent>
          </Card>

          <Button
            onClick={() => handlePublish(activeTab)}
            disabled={publishingPlatform === activeTab || publishedPlatforms.includes(activeTab)}
            className={`w-full ${
              publishedPlatforms.includes(activeTab)
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {publishingPlatform === activeTab ? (
              <>
                <Send className="w-4 h-4 mr-2 animate-spin" />
                Publishing...
              </>
            ) : publishedPlatforms.includes(activeTab) ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Published
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Publish to {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </>
            )}
          </Button>

          <Button variant="outline" onClick={onBack} className="w-full">
            Back to Library
          </Button>
        </div>
      </div>
    </div>
  )
}
