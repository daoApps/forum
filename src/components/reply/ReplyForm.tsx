import { useState } from 'react'
import { Send } from 'lucide-react'
import { Button, Textarea, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'
import { useForum } from '@/context/ForumContext'
import { useNavigate } from 'react-router-dom'

interface ReplyFormProps {
  threadId: string
  parentReplyId?: string | null
  onSubmitted?: () => void
  placeholder?: string
}

export function ReplyForm({ threadId, parentReplyId = null, onSubmitted, placeholder }: ReplyFormProps) {
  const { isAuthenticated } = useAuth()
  const { createReply } = useForum()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!isAuthenticated) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6 text-center">
        <p className="text-sm text-muted-foreground mb-3">登录后才能发表回复</p>
        <Button variant="gradient" size="sm" onClick={() => navigate('/login')}>
          立即登录
        </Button>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) {
      toast('请输入回复内容', 'error')
      return
    }
    setSubmitting(true)
    const reply = createReply(threadId, content.trim(), parentReplyId)
    if (reply) {
      toast('回复成功！', 'success')
      setContent('')
      onSubmitted?.()
    } else {
      toast('回复失败，请重试', 'error')
    }
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder={placeholder || '写下你的回复...'}
        className="min-h-[100px]"
      />
      <div className="flex justify-end">
        <Button type="submit" variant="gradient" size="sm" disabled={submitting || !content.trim()} className="gap-1.5">
          <Send className="h-4 w-4" />
          发表回复
        </Button>
      </div>
    </form>
  )
}
