import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, MessageSquare, Award, Star, ArrowLeft } from 'lucide-react'
import { Badge, Avatar } from '@tao/ui'
import { ThreadCard } from '@/components/thread/ThreadCard'
import { useForum } from '@/context/ForumContext'
import { store } from '@/data/store'
import { formatDate, getReputationLevel } from '@tao/shared'

export function ProfilePage() {
  const { id } = useParams<{ id: string }>()
  const { threads } = useForum()
  const user = id ? store.getUser(id) : undefined

  const userThreads = useMemo(() => {
    if (!id) return []
    return threads.filter(t => t.authorId === id && t.status === 'active')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [threads, id])

  const userReplies = useMemo(() => {
    if (!id) return []
    return store.getReplies().filter(r => r.authorId === id && r.status === 'active')
  }, [id])

  if (!user) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h2 className="text-xl font-semibold text-foreground mb-2">用户不存在</h2>
        <Link to="/"><button className="text-primary hover:underline text-sm">返回首页</button></Link>
      </div>
    )
  }

  const repLevel = getReputationLevel(user.reputation)

  return (
    <div className="space-y-6 animate-fade-in">
      <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </Link>

      {/* Profile Header */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {/* Banner */}
        <div className="h-32 sm:h-40 bg-gradient-hero relative">
          <div className="absolute inset-0 bg-gradient-primary opacity-20" />
        </div>

        {/* Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 sm:-mt-12">
            <Avatar name={user.displayName} size="xl" className="h-20 w-20 sm:h-24 sm:w-24 text-2xl ring-4 ring-card" />
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold text-foreground">{user.displayName}</h1>
                {user.role !== 'user' && (
                  <Badge variant={user.role === 'admin' ? 'primary' : 'warning'}>
                    {user.role === 'admin' ? '管理员' : '版主'}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="h-5 w-5 text-reputation" />
              <span className="text-lg font-bold text-reputation">{user.reputation}</span>
              <span className={`text-sm font-medium ${repLevel.color}`}>{repLevel.title}</span>
            </div>
          </div>

          {user.bio && (
            <p className="text-sm text-muted-foreground mt-4 max-w-2xl">{user.bio}</p>
          )}

          {/* Stats */}
          <div className="flex items-center gap-6 mt-4 flex-wrap text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" /> 加入于 {formatDate(user.joinedAt)}
            </span>
            <span className="text-muted-foreground"><strong className="text-foreground">{user.threadCount}</strong> 主题</span>
            <span className="text-muted-foreground"><strong className="text-foreground">{userReplies.length}</strong> 回复</span>
          </div>

          {/* Badges */}
          {user.badges.length > 0 && (
            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                <Award className="h-3 w-3" /> 徽章
              </h3>
              <div className="flex gap-2 flex-wrap">
                {user.badges.map(badge => (
                  <div key={badge.id} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border" title={badge.description}>
                    <span>{badge.icon}</span>
                    <span className="text-xs font-medium text-foreground">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* User's Threads */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          发起的讨论 ({userThreads.length})
        </h2>
        <div className="space-y-3">
          {userThreads.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">暂无发帖记录</p>
          ) : (
            userThreads.map(thread => (
              <ThreadCard key={thread.id} thread={thread} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
