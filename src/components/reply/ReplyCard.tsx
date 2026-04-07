import { useState } from 'react'
import { CheckCircle, CornerDownRight, MoreHorizontal, Trash2, Flag } from 'lucide-react'
import { Avatar, Badge } from '@tao/ui'
import { VoteButton } from '@/components/thread/VoteButton'
import { useForum } from '@/context/ForumContext'
import { useAuth } from '@/context/AuthContext'
import { store } from '@/data/store'
import { formatDate, cn } from '@tao/shared'
import type { Reply } from '@/types'

interface ReplyCardProps {
  reply: Reply
  threadAuthorId: string
  isNested?: boolean
  onReply?: (replyId: string) => void
}

export function ReplyCard({ reply, threadAuthorId, isNested = false, onReply }: ReplyCardProps) {
  const { voteReply, getReplyVote, markBestAnswer, deleteReply } = useForum()
  const { user } = useAuth()
  const author = store.getUser(reply.authorId)
  const score = reply.upvotes.length - reply.downvotes.length
  const currentVote = getReplyVote(reply.id)
  const [showMenu, setShowMenu] = useState(false)
  const isThreadAuthor = user?.id === threadAuthorId
  const canMarkBest = isThreadAuthor && !reply.isBestAnswer
  const canDelete = user?.id === reply.authorId || user?.role === 'admin' || user?.role === 'moderator'

  return (
    <div className={cn(
      "rounded-lg border p-4 transition-smooth",
      reply.isBestAnswer
        ? "border-success/40 bg-success/[0.03]"
        : "border-border bg-card hover:bg-surface-hover/30",
      isNested && "ml-6 sm:ml-10"
    )}>
      {reply.isBestAnswer && (
        <div className="flex items-center gap-1.5 mb-3">
          <Badge variant="success" className="gap-1">
            <CheckCircle className="h-3 w-3" /> 最佳回答
          </Badge>
        </div>
      )}

      <div className="flex gap-3">
        <VoteButton
          score={score}
          currentVote={currentVote}
          onVote={(dir) => voteReply(reply.id, dir)}
          size="sm"
        />

        <div className="flex-1 min-w-0">
          {/* Author info */}
          <div className="flex items-center gap-2 mb-2">
            <Avatar name={author?.displayName || '?'} size="sm" />
            <span className="text-sm font-medium text-foreground">{author?.displayName}</span>
            <span className="text-xs text-muted-foreground">@{author?.username}</span>
            {author?.role === 'admin' && <Badge variant="primary" className="text-[10px] py-0">管理员</Badge>}
            {author?.role === 'moderator' && <Badge variant="warning" className="text-[10px] py-0">版主</Badge>}
            <span className="text-xs text-muted-foreground ml-auto">{formatDate(reply.createdAt)}</span>
          </div>

          {/* Content */}
          <div className="text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
            {reply.content}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            {user && onReply && (
              <button
                onClick={() => onReply(reply.id)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-fast"
              >
                <CornerDownRight className="h-3 w-3" /> 回复
              </button>
            )}
            {canMarkBest && (
              <button
                onClick={() => markBestAnswer(reply.threadId, reply.id)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-success transition-fast"
              >
                <CheckCircle className="h-3 w-3" /> 标记为最佳
              </button>
            )}

            {/* More menu */}
            <div className="relative ml-auto">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-muted-foreground hover:text-foreground transition-fast p-1 rounded"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
              {showMenu && (
                <div className="absolute right-0 top-full mt-1 w-36 rounded-lg border border-border bg-card shadow-elegant animate-scale-in overflow-hidden z-10">
                  <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-muted-foreground hover:bg-surface-hover transition-fast">
                    <Flag className="h-3 w-3" /> 举报
                  </button>
                  {canDelete && (
                    <button
                      onClick={() => { deleteReply(reply.id); setShowMenu(false) }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs text-destructive hover:bg-surface-hover transition-fast"
                    >
                      <Trash2 className="h-3 w-3" /> 删除
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
