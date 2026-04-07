import { Link, useLocation } from 'react-router-dom'
import { useForum } from '@/context/ForumContext'
import { cn } from '@tao/shared'
import { TrendingUp, Hash } from 'lucide-react'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { categories, tags } = useForum()
  const location = useLocation()

  const sortedCategories = [...categories].sort((a, b) => a.order - b.order)
  const topTags = [...tags].sort((a, b) => b.usageCount - a.usageCount).slice(0, 8)

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}

      <aside
        className={cn(
          "fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 border-r border-border bg-card overflow-y-auto transition-smooth",
          "lg:sticky lg:translate-x-0 lg:shrink-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-2">
              分类
            </h3>
            <nav className="space-y-0.5">
              {sortedCategories.map(cat => {
                const isActive = location.pathname === `/category/${cat.slug}`
                return (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-fast group",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                    )}
                  >
                    <span className="text-base">{cat.icon}</span>
                    <span className="flex-1 truncate">{cat.name}</span>
                    <span className={cn(
                      "text-xs tabular-nums",
                      isActive ? "text-primary/70" : "text-muted-foreground/60"
                    )}>
                      {cat.threadCount}
                    </span>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Trending Tags */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 px-2 flex items-center gap-1.5">
              <TrendingUp className="h-3 w-3" />
              热门标签
            </h3>
            <div className="flex flex-wrap gap-1.5 px-2">
              {topTags.map(tag => (
                <Link
                  key={tag.id}
                  to={`/search?q=${tag.name}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs bg-secondary text-muted-foreground hover:text-foreground hover:bg-surface-hover transition-fast"
                >
                  <Hash className="h-3 w-3" />
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="px-2">
            <div className="rounded-lg border border-border bg-surface p-4 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">社区统计</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-lg font-bold text-foreground">156</p>
                  <p className="text-xs text-muted-foreground">活跃用户</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">1.2K</p>
                  <p className="text-xs text-muted-foreground">讨论主题</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">8.5K</p>
                  <p className="text-xs text-muted-foreground">回复总数</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">42K</p>
                  <p className="text-xs text-muted-foreground">投票总数</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
