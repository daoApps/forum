import { useState, useMemo, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Eye, Clock, MessageSquare, Pin, Lock, CheckCircle,
  MoreHorizontal, Trash2, Flag, Share2
} from 'lucide-react'
import { Button, Badge, Avatar, useToast } from '@tao/ui'
import { VoteButton } from '@/components/thread/VoteButton'
import { ReplyCard } from '@/components/reply/ReplyCard'
import { ReplyForm } from '@/components/reply/ReplyForm'
import { useForum } from '@/context/ForumContext'
import { useAuth } from '@/context/AuthContext'
import { store } from '@/data/store'
import { formatDate, cn, getReputationLevel } from '@tao/shared'
import type { ReplySortBy } from '@/types'

export function ThreadPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { voteThread, getThreadVote, getReplies, categories, tags: allTags, deleteThread, togglePin, toggleLock, hideThread } = useForum()
  const { toast } = useToast()
  const [replySortBy, setReplySortBy] = useState<ReplySortBy>('votes')
  const [replyToId, setReplyToId] = useState<string | null>(null)
  const [showMenu, setShowMenu] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const thread = id ? store.getThread(id) : undefined
  const author = thread ? store.getUser(thread.authorId) : undefined

  // Increment view count
  useEffect(() => {
    if (thread) {
      thread.viewCount += 1
      store.saveThread(thread)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const replies = useMemo(() => {
    if (!id) return []
    const all = getReplies(id)
    const sorted = [...all]

    switch (replySortBy) {
      case 'votes':
        sorted.sort((a, b) => {
          if (a.isBestAnswer) return -1
          if (b.isBestAnswer) return 1
          return (b.upvotes.length - b.downvotes.length) - (a.upvotes.length - a.downvotes.length)
        })
        break
      case 'latest':
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'oldest':
        sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        break
    }
    return sorted
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, replySortBy, refreshKey])

  if (!thread || !author) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h2 className="text-xl font-semibold text-foreground mb-2">帖子不存在</h2>
        <p className="text-muted-foreground mb-4">该帖子可能已被删除</p>
        <Link to="/"><Button variant="outline">返回首页</Button></Link>
      </div>
    )
  }

  const category = categories.find(c => c.id === thread.categoryId)
  const threadTags = thread.tags.map(tid => allTags.find(t => t.id === tid)).filter(Boolean)
  const score = thread.upvotes.length - thread.downvotes.length
  const currentVote = getThreadVote(thread.id)
  const repLevel = getReputationLevel(author.reputation)
  const isAuthor = user?.id === thread.authorId
  const isMod = user?.role === 'admin' || user?.role === 'moderator'
  const topLevelReplies = replies.filter(r => !r.parentReplyId)
  const nestedReplies = (parentId: string) => replies.filter(r => r.parentReplyId === parentId)

  const handleDelete = () => {
    deleteThread(thread.id)
    toast('帖子已删除', 'success')
    navigate('/')
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </button>

      {/* Thread Header */}
      <div className="space-y-4">
        <div className="flex items-start gap-2 flex-wrap">
          {thread.isPinned && <Badge variant="primary" className="gap-1"><Pin className="h-3 w-3" /> 置顶</Badge>}
          {thread.isLocked && <Badge variant="warning" className="gap-1"><Lock className="h-3 w-3" /> 已锁定</Badge>}
          {thread.isSolved && <Badge variant="success" className="gap-1"><CheckCircle className="h-3 w-3" /> 已解决</Badge>}
          {category && (
            <Link to={`/category/${category.slug}`}>
              <Badge variant="outline" className="hover:bg-surface-hover transition-fast">{category.icon} {category.name}</Badge>
            </Link>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">{thread.title}</h1>

        {/* Author & Meta */}
        <div className="flex items-center gap-4 flex-wrap">
          <Link to={`/user/${author.id}`} className="flex items-center gap-2 hover:opacity-80 transition-fast">
            <Avatar name={author.displayName} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{author.displayName}</span>
                {author.role !== 'user' && (
                  <Badge variant={author.role === 'admin' ? 'primary' : 'warning'} className="text-[10px] py-0">
                    {author.role === 'admin' ? '管理员' : '版主'}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={repLevel.color}>★ {author.reputation} {repLevel.title}</span>
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-3 text-xs text-muted-foreground ml-auto">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {formatDate(thread.createdAt)}</span>
            <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {thread.viewCount}</span>
            <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {thread.replyCount}</span>
          </div>
        </div>

        {/* Tags */}
        {threadTags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {threadTags.map(tag => tag && (
              <span key={tag.id} className="px-2 py-1 rounded text-xs bg-secondary text-muted-foreground">{tag.name}</span>
            ))}
          </div>
        )}
      </div>

      {/* Thread Body */}
      <div className="flex gap-4">
        <div className="hidden sm:flex pt-2">
          <VoteButton score={score} currentVote={currentVote} onVote={(dir) => voteThread(thread.id, dir)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="prose prose-invert max-w-none text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
              {thread.content}
            </div>
          </div>

          {/* Thread Actions */}
          <div className="flex items-center gap-2 mt-3">
            <div className="sm:hidden">
              <VoteButton score={score} currentVote={currentVote} onVote={(dir) => voteThread(thread.id, dir)} size="sm" horizontal />
            </div>
            <button
              onClick={() => { navigator.clipboard.writeText(window.location.href); toast('链接已复制', 'success') }}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-fast"
            >
              <Share2 className="h-3 w-3" /> 分享
            </button>
            {(isAuthor || isMod) && (
              <div className="relative ml-auto">
                <button onClick={() => setShowMenu(!showMenu)} className="text-muted-foreground hover:text-foreground transition-fast p-1">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
                {showMenu && (
                  <div className="absolute right-0 top-full mt-1 w-40 rounded-lg border border-border bg-card shadow-elegant animate-scale-in overflow-hidden z-10">
                    {isMod && (
                      <>
                        <button onClick={() => { togglePin(thread.id); setShowMenu(false) }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-surface-hover transition-fast">
                          <Pin className="h-3 w-3" /> {thread.isPinned ? '取消置顶' : '置顶'}
                        </button>
                        <button onClick={() => { toggleLock(thread.id); setShowMenu(false) }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-surface-hover transition-fast">
                          <Lock className="h-3 w-3" /> {thread.isLocked ? '解锁' : '锁定'}
                        </button>
                        <button onClick={() => { hideThread(thread.id); setShowMenu(false); navigate('/') }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-surface-hover transition-fast">
                          <Flag className="h-3 w-3" /> 隐藏
                        </button>
                      </>
                    )}
                    {(isAuthor || isMod) && (
                      <button onClick={() => { handleDelete(); setShowMenu(false) }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-xs text-destructive hover:bg-surface-hover transition-fast">
                        <Trash2 className="h-3 w-3" /> 删除
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Replies Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {replies.length} 条回复
          </h2>
          <div className="flex items-center gap-1 rounded-lg bg-surface p-1">
            {(['votes', 'latest', 'oldest'] as ReplySortBy[]).map(key => (
              <button
                key={key}
                onClick={() => setReplySortBy(key)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-fast",
                  replySortBy === key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {key === 'votes' ? '最高票' : key === 'latest' ? '最新' : '最早'}
              </button>
            ))}
          </div>
        </div>

        {/* Reply list */}
        <div className="space-y-3">
          {topLevelReplies.map(reply => (
            <div key={reply.id}>
              <ReplyCard
                reply={reply}
                threadAuthorId={thread.authorId}
                onReply={(rid) => setReplyToId(replyToId === rid ? null : rid)}
              />
              {/* Nested replies */}
              {nestedReplies(reply.id).map(nested => (
                <ReplyCard key={nested.id} reply={nested} threadAuthorId={thread.authorId} isNested />
              ))}
              {/* Inline reply form */}
              {replyToId === reply.id && (
                <div className="ml-6 sm:ml-10 mt-2">
                  <ReplyForm
                    threadId={thread.id}
                    parentReplyId={reply.id}
                    onSubmitted={() => { setReplyToId(null); setRefreshKey(k => k + 1) }}
                    placeholder={`回复 ${store.getUser(reply.authorId)?.displayName}...`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main reply form */}
        {!thread.isLocked ? (
          <div className="pt-4 border-t border-border">
            <h3 className="text-base font-semibold text-foreground mb-3">发表你的看法</h3>
            <ReplyForm threadId={thread.id} onSubmitted={() => setRefreshKey(k => k + 1)} />
          </div>
        ) : (
          <div className="text-center py-6 text-sm text-muted-foreground border-t border-border">
            该主题已被锁定，无法回复
          </div>
        )}
      </div>
    </div>
  )
}
