import { ChevronUp, ChevronDown } from 'lucide-react'
import { cn } from '@tao/shared'
import type { VoteDirection } from '@/types'

interface VoteButtonProps {
  score: number
  currentVote: VoteDirection
  onVote: (direction: VoteDirection) => void
  size?: 'sm' | 'md'
  horizontal?: boolean
}

export function VoteButton({ score, currentVote, onVote, size = 'md', horizontal = false }: VoteButtonProps) {
  const handleVote = (direction: 'up' | 'down') => {
    if (currentVote === direction) {
      onVote(null) // toggle off
    } else {
      onVote(direction)
    }
  }

  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const btnSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'
  const textSize = size === 'sm' ? 'text-sm' : 'text-base'

  return (
    <div className={cn("flex items-center gap-0.5", horizontal ? "flex-row" : "flex-col")}>
      <button
        onClick={() => handleVote('up')}
        className={cn(
          "rounded-full flex items-center justify-center transition-fast hover:bg-surface-hover",
          btnSize,
          currentVote === 'up' ? "text-vote-up bg-success/10" : "text-muted-foreground"
        )}
        title="赞同"
      >
        <ChevronUp className={cn(iconSize, currentVote === 'up' && "animate-vote-bounce")} />
      </button>
      <span className={cn(
        "font-bold tabular-nums min-w-[2ch] text-center",
        textSize,
        score > 0 ? "text-vote-up" : score < 0 ? "text-vote-down" : "text-muted-foreground"
      )}>
        {score}
      </span>
      <button
        onClick={() => handleVote('down')}
        className={cn(
          "rounded-full flex items-center justify-center transition-fast hover:bg-surface-hover",
          btnSize,
          currentVote === 'down' ? "text-vote-down bg-destructive/10" : "text-muted-foreground"
        )}
        title="反对"
      >
        <ChevronDown className={cn(iconSize, currentVote === 'down' && "animate-vote-bounce")} />
      </button>
    </div>
  )
}
