import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ThreadCard } from '@/components/thread/ThreadCard'
import { useForum } from '@/context/ForumContext'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const { threads, categories } = useForum()

  const category = categories.find(c => c.slug === slug)

  const catThreads = useMemo(() => {
    if (!category) return []
    return threads
      .filter(t => t.categoryId === category.id && t.status === 'active')
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1
        if (!a.isPinned && b.isPinned) return 1
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      })
  }, [threads, category])

  if (!category) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h2 className="text-xl font-semibold text-foreground mb-2">分类不存在</h2>
        <Link to="/"><button className="text-primary hover:underline text-sm">返回首页</button></Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </Link>

      {/* Category Header */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{category.icon}</span>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{category.name}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{category.description}</p>
          </div>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          共 <strong className="text-foreground">{catThreads.length}</strong> 个讨论
        </div>
      </div>

      {/* Thread List */}
      <div className="space-y-3">
        {catThreads.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">该分类下暂无讨论</p>
          </div>
        ) : (
          catThreads.map(thread => (
            <ThreadCard key={thread.id} thread={thread} />
          ))
        )}
      </div>
    </div>
  )
}
