import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, X } from 'lucide-react'
import { Button, Input, Textarea, Badge, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'
import { useForum } from '@/context/ForumContext'
import { cn } from '@tao/shared'

export function CreateThreadPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { categories, tags: allTags, createThread } = useForum()
  const { toast } = useToast()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)

  if (!isAuthenticated) {
    navigate('/login')
    return null
  }

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : prev.length < 5 ? [...prev, tagId] : prev
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) { toast('请输入标题', 'error'); return }
    if (!content.trim()) { toast('请输入内容', 'error'); return }
    if (!categoryId) { toast('请选择分类', 'error'); return }

    setSubmitting(true)
    const thread = createThread({ title: title.trim(), content: content.trim(), categoryId, tags: selectedTags })
    if (thread) {
      toast('发布成功！', 'success')
      navigate(`/thread/${thread.id}`)
    } else {
      toast('发布失败', 'error')
    }
    setSubmitting(false)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </button>

      <div>
        <h1 className="text-2xl font-bold text-foreground">发起新讨论</h1>
        <p className="text-sm text-muted-foreground mt-1">分享你的想法、提出问题或展示你的项目</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">标题</label>
          <Input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="一个清晰简洁的标题..."
            maxLength={200}
          />
          <p className="text-xs text-muted-foreground text-right">{title.length}/200</p>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">分类</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm text-left transition-fast",
                  categoryId === cat.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            标签 <span className="text-muted-foreground font-normal">（最多5个）</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-medium border transition-fast",
                  selectedTags.includes(tag.id)
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40"
                )}
              >
                {tag.name}
                {selectedTags.includes(tag.id) && <X className="h-3 w-3 ml-1 inline" />}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">内容</label>
          <Textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="详细描述你的问题或想法...&#10;&#10;支持 Markdown 语法"
            className="min-h-[300px]"
          />
        </div>

        {/* Preview selected tags */}
        {selectedTags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">已选标签：</span>
            {selectedTags.map(tid => {
              const tag = allTags.find(t => t.id === tid)
              return tag && (
                <Badge key={tid} variant="primary" className="gap-1 cursor-pointer" onClick={() => toggleTag(tid)}>
                  {tag.name} <X className="h-3 w-3" />
                </Badge>
              )
            })}
          </div>
        )}

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>取消</Button>
          <Button type="submit" variant="gradient" disabled={submitting} className="gap-1.5">
            <Send className="h-4 w-4" />
            发布
          </Button>
        </div>
      </form>
    </div>
  )
}
