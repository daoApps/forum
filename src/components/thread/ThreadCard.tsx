import { Link } from 'react-router-dom'
import { MessageSquare, Eye, Pin, Lock, CheckCircle, Clock } from 'lucide-react'
import { Badge, Avatar } from '@tao/ui'
import { VoteButton } from './VoteButton'
import { useForum } from '@/context/ForumContext'
import { store } from '@/data/store'
import { formatDate, cn } from '@tao/shared'
import type { Thread } from '@/types'

interface ThreadCardProps {
  thread: Thread
}

export function ThreadCard({ thread }: ThreadCardProps) {
  const { voteThread, getThreadVote, categories, tags: allTags } = useForum()
  const author = store.getUser(thread.authorId)
  const category = categories.find(c => c.id === thread.categoryId)
  const threadTags = thread.tags.map(tid => allTags.find(t => t.id === tid)).filter(Boolean)
  const score = thread.upvotes.length - thread.downvotes.length
  const currentVote = getThreadVote(thread.id)

  return (
    <div className={cn(
      "group rounded-lg border border-border bg-card p-4 hover:shadow-card-hover transition-smooth",
      thread.isPinned && "border-primary/30 bg-primary/[0.02]"
    )}>
      <div className="flex gap-4">
        {/* Vote column */}
        <div className="hidden sm:flex">
          <VoteButton
            score={score}
            currentVote={currentVote}
            onVote={(dir) => voteThread(thread.id, dir)}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Status badges */}
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            {thread.isPinned && (
              <Badge variant="primary" className="gap-1">
                <Pin className="h-3 w-3" /> 置顶
              </Badge>
            )}
            {thread.isLocked && (
              <Badge variant="warning" className="gap-1">
                <Lock className="h-3 w-3" /> 已锁定
              </Badge>
            )}
            {thread.isSolved && (
              <Badge variant="success" className="gap-1">
                <CheckCircle className="h-3 w-3" /> 已解决
              </Badge>
            )}
            {category && (
              <Link to={`/category/${category.slug}`}>
                <Badge variant="outline" className="hover:bg-surface-hover transition-fast">
                  {category.icon} {category.name}
                </Badge>
              </Link>
            )}
          </div>

          {/* Title */}
          <Link to={`/thread/${thread.id}`} className="block group/title">
            <h3 className="text-base font-semibold text-foreground group-hover/title:text-primary transition-fast line-clamp-2">
              {thread.title}
            </h3>
          </Link>

          {/* Tags */}
          {threadTags.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              {threadTags.map(tag => tag && (
                <span key={tag.id} className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground flex-wrap">
            <Link to={`/user/${thread.authorId}`} className="flex items-center gap-1.5 hover:text-foreground transition-fast">
              <Avatar name={author?.displayName || '?'} size="sm" className="h-5 w-5 text-[10px]" />
              <span>{author?.displayName || '未知用户'}</span>
            </Link>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDate(thread.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {thread.viewCount}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {thread.replyCount}
            </span>

            {/* Mobile vote */}
            <div className="sm:hidden ml-auto">
              <VoteButton
                score={score}
                currentVote={currentVote}
                onVote={(dir) => voteThread(thread.id, dir)}
                size="sm"
                horizontal
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
