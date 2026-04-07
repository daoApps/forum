import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, Search as SearchIcon } from 'lucide-react'
import { ThreadCard } from '@/components/thread/ThreadCard'
import { useForum } from '@/context/ForumContext'

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { searchThreads } = useForum()

  const results = useMemo(() => {
    if (!query.trim()) return []
    return searchThreads(query.trim())
  }, [query, searchThreads])

  return (
    <div className="space-y-6 animate-fade-in">
      <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </Link>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <SearchIcon className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">搜索结果</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {query ? (
            <>关于「<span className="text-foreground font-medium">{query}</span>」共找到 <strong className="text-foreground">{results.length}</strong> 个结果</>
          ) : '请输入搜索关键词'}
        </p>
      </div>

      <div className="space-y-3">
        {results.length === 0 && query ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground mb-2">未找到相关讨论</p>
            <p className="text-sm text-muted-foreground">试试使用其他关键词搜索</p>
          </div>
        ) : (
          results.map(thread => (
            <ThreadCard key={thread.id} thread={thread} />
          ))
        )}
      </div>
    </div>
  )
}
