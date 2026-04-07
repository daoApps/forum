import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Flame, Clock, TrendingUp, HelpCircle, Plus } from 'lucide-react'
import { Button } from '@tao/ui'
import { ThreadCard } from '@/components/thread/ThreadCard'
import { useAuth } from '@/context/AuthContext'
import { useForum } from '@/context/ForumContext'
import { cn } from '@tao/shared'
import type { ThreadSortBy } from '@/types'

const sortOptions: { key: ThreadSortBy; label: string; icon: React.ReactNode }[] = [
  { key: 'popular', label: '热门', icon: <Flame className="h-4 w-4" /> },
  { key: 'latest', label: '最新', icon: <Clock className="h-4 w-4" /> },
  { key: 'most_voted', label: '最高票', icon: <TrendingUp className="h-4 w-4" /> },
  { key: 'unanswered', label: '待回答', icon: <HelpCircle className="h-4 w-4" /> },
]

export function HomePage() {
  const { isAuthenticated } = useAuth()
  const { threads } = useForum()
  const [sortBy, setSortBy] = useState<ThreadSortBy>('popular')

  const activeThreads = useMemo(() => {
    return threads.filter(t => t.status === 'active')
  }, [threads])

  const sortedThreads = useMemo(() => {
    const list = [...activeThreads]
    // Pinned always first
    const pinned = list.filter(t => t.isPinned)
    const rest = list.filter(t => !t.isPinned)

    switch (sortBy) {
      case 'latest':
        rest.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'popular':
        rest.sort((a, b) => (b.viewCount + b.replyCount * 3) - (a.viewCount + a.replyCount * 3))
        break
      case 'most_voted':
        rest.sort((a, b) => (b.upvotes.length - b.downvotes.length) - (a.upvotes.length - a.downvotes.length))
        break
      case 'unanswered':
        return [...pinned, ...rest.filter(t => t.replyCount === 0)]
    }
    return [...pinned, ...rest]
  }, [activeThreads, sortBy])

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden border border-border">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            欢迎来到 <span className="text-gradient">Nexus</span> 社区
          </h1>
          <p className="text-muted-foreground max-w-lg mb-6">
            一个开发者的知识分享平台。提问、讨论、分享你的经验，与志同道合的朋友一起成长。
          </p>
          {!isAuthenticated && (
            <div className="flex gap-3">
              <Link to="/register">
                <Button variant="gradient">加入社区</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">登录</Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Sort & Actions */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-surface p-1">
          {sortOptions.map(opt => (
            <button
              key={opt.key}
              onClick={() => setSortBy(opt.key)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-fast",
                sortBy === opt.key
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt.icon}
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
        </div>

        {isAuthenticated && (
          <Link to="/new">
            <Button variant="gradient" size="sm" className="gap-1.5">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">发起讨论</span>
            </Button>
          </Link>
        )}
      </div>

      {/* Thread List */}
      <div className="space-y-3">
        {sortedThreads.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">暂无讨论</p>
          </div>
        ) : (
          sortedThreads.map(thread => (
            <ThreadCard key={thread.id} thread={thread} />
          ))
        )}
      </div>
    </div>
  )
}
