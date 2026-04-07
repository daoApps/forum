import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search, Bell, Plus, Menu, X, LogOut, User, Settings, Shield,
  ChevronDown
} from 'lucide-react'
import { Button, Avatar } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'
import { useForum } from '@/context/ForumContext'
import { cn, formatDate } from '@tao/shared'

interface HeaderProps {
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export function Header({ onToggleSidebar, sidebarOpen }: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth()
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useForum()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)
  const userRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false)
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="sticky top-0 z-40 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Mobile menu */}
        <button onClick={onToggleSidebar} className="lg:hidden text-muted-foreground hover:text-foreground transition-fast">
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow-sm">
            <span className="text-sm font-bold text-primary-foreground">N</span>
          </div>
          <span className="text-lg font-bold text-foreground hidden sm:block">Nexus</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索讨论..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-10 pr-4 rounded-lg border border-border bg-surface text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Button variant="gradient" size="sm" onClick={() => navigate('/new')} className="hidden sm:flex gap-1.5">
                <Plus className="h-4 w-4" />
                <span>发帖</span>
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={() => navigate('/new')} className="sm:hidden">
                <Plus className="h-4 w-4" />
              </Button>

              {/* Notifications */}
              <div ref={notifRef} className="relative">
                <Button variant="ghost" size="icon-sm" onClick={() => setShowNotifications(!showNotifications)} className="relative">
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </Button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-lg border border-border bg-card shadow-elegant animate-scale-in overflow-hidden">
                    <div className="p-3 border-b border-border flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">通知</span>
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-xs text-primary hover:underline">全部标为已读</button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-sm text-muted-foreground">暂无通知</div>
                      ) : (
                        notifications.slice(0, 10).map(n => (
                          <button
                            key={n.id}
                            onClick={() => {
                              markNotificationRead(n.id)
                              navigate(n.link)
                              setShowNotifications(false)
                            }}
                            className={cn(
                              "w-full text-left p-3 hover:bg-surface-hover transition-fast border-b border-border last:border-0",
                              !n.isRead && "bg-primary/5"
                            )}
                          >
                            <p className="text-sm text-foreground line-clamp-2">{n.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{formatDate(n.createdAt)}</p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div ref={userRef} className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-surface-hover transition-fast"
                >
                  <Avatar name={user?.displayName || ''} size="sm" />
                  <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-border bg-card shadow-elegant animate-scale-in overflow-hidden">
                    <div className="p-3 border-b border-border">
                      <p className="text-sm font-semibold text-foreground">{user?.displayName}</p>
                      <p className="text-xs text-muted-foreground">@{user?.username}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs font-semibold text-reputation">★ {user?.reputation}</span>
                        <span className="text-xs text-muted-foreground">声誉</span>
                      </div>
                    </div>
                    <div className="p-1">
                      <button onClick={() => { navigate(`/user/${user?.id}`); setShowUserMenu(false) }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-surface-hover rounded-md transition-fast">
                        <User className="h-4 w-4 text-muted-foreground" /> 个人主页
                      </button>
                      <button onClick={() => { navigate('/settings'); setShowUserMenu(false) }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-surface-hover rounded-md transition-fast">
                        <Settings className="h-4 w-4 text-muted-foreground" /> 设置
                      </button>
                      {(user?.role === 'admin' || user?.role === 'moderator') && (
                        <button onClick={() => { navigate('/admin'); setShowUserMenu(false) }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-surface-hover rounded-md transition-fast">
                          <Shield className="h-4 w-4 text-muted-foreground" /> 管理面板
                        </button>
                      )}
                      <div className="border-t border-border my-1" />
                      <button onClick={() => { logout(); setShowUserMenu(false); navigate('/') }}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-surface-hover rounded-md transition-fast">
                        <LogOut className="h-4 w-4" /> 退出登录
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>登录</Button>
              <Button variant="gradient" size="sm" onClick={() => navigate('/register')}>注册</Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
