import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield, Users, MessageSquare, Flag, ArrowLeft, Trash2, Eye, EyeOff,
  Pin, Lock, Search, AlertTriangle
} from 'lucide-react'
import { Button, Input, Badge, Avatar, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'
import { useForum } from '@/context/ForumContext'
import { store } from '@/data/store'
import { formatDate, cn, truncateText } from '@tao/shared'

type Tab = 'threads' | 'users' | 'reports'

export function AdminPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { threads, deleteThread, togglePin, toggleLock, hideThread } = useForum()
  const { toast } = useToast()
  const [tab, setTab] = useState<Tab>('threads')
  const [search, setSearch] = useState('')

  if (!user || (user.role !== 'admin' && user.role !== 'moderator')) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <AlertTriangle className="h-12 w-12 text-warning mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">权限不足</h2>
        <p className="text-muted-foreground mb-4">你需要管理员或版主权限才能访问此页面</p>
        <Button variant="outline" onClick={() => navigate('/')}>返回首页</Button>
      </div>
    )
  }

  const allUsers = store.getUsers()
  const allThreads = threads.filter(t => {
    if (!search.trim()) return true
    return t.title.toLowerCase().includes(search.toLowerCase())
  })

  const filteredUsers = allUsers.filter(u => {
    if (!search.trim()) return true
    return u.displayName.toLowerCase().includes(search.toLowerCase()) ||
           u.username.toLowerCase().includes(search.toLowerCase())
  })

  const tabs = [
    { key: 'threads' as Tab, label: '内容管理', icon: <MessageSquare className="h-4 w-4" />, count: threads.length },
    { key: 'users' as Tab, label: '用户管理', icon: <Users className="h-4 w-4" />, count: allUsers.length },
    { key: 'reports' as Tab, label: '举报处理', icon: <Flag className="h-4 w-4" />, count: 3 },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </button>

      <div className="flex items-center gap-3">
        <Shield className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">管理面板</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: '总用户', value: allUsers.length, color: 'text-primary' },
          { label: '总主题', value: threads.length, color: 'text-success' },
          { label: '隐藏内容', value: threads.filter(t => t.status === 'hidden').length, color: 'text-warning' },
          { label: '待处理举报', value: 3, color: 'text-destructive' },
        ].map(stat => (
          <div key={stat.label} className="rounded-lg border border-border bg-card p-4">
            <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 rounded-lg bg-surface p-1">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-fast",
              tab === t.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.icon} {t.label}
            <span className="text-xs opacity-60">({t.count})</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={tab === 'users' ? '搜索用户...' : '搜索内容...'}
          className="pl-10"
        />
      </div>

      {/* Content Management */}
      {tab === 'threads' && (
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase">标题</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden sm:table-cell">作者</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">状态</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">时间</th>
                <th className="text-right p-3 text-xs font-semibold text-muted-foreground uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {allThreads.map(thread => {
                const author = store.getUser(thread.authorId)
                return (
                  <tr key={thread.id} className="border-b border-border last:border-0 hover:bg-surface-hover transition-fast">
                    <td className="p-3">
                      <button onClick={() => navigate(`/thread/${thread.id}`)} className="text-foreground hover:text-primary transition-fast text-left">
                        {truncateText(thread.title, 40)}
                      </button>
                      <div className="flex items-center gap-1 mt-1">
                        {thread.isPinned && <Badge variant="primary" className="text-[10px] py-0">置顶</Badge>}
                        {thread.isLocked && <Badge variant="warning" className="text-[10px] py-0">锁定</Badge>}
                        {thread.status === 'hidden' && <Badge variant="destructive" className="text-[10px] py-0">隐藏</Badge>}
                      </div>
                    </td>
                    <td className="p-3 hidden sm:table-cell text-muted-foreground">{author?.displayName}</td>
                    <td className="p-3 hidden md:table-cell">
                      <Badge variant={thread.status === 'active' ? 'success' : 'destructive'} className="text-[10px]">
                        {thread.status === 'active' ? '正常' : '隐藏'}
                      </Badge>
                    </td>
                    <td className="p-3 hidden md:table-cell text-xs text-muted-foreground">{formatDate(thread.createdAt)}</td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon-sm" title={thread.isPinned ? '取消置顶' : '置顶'}
                          onClick={() => togglePin(thread.id)}>
                          <Pin className={cn("h-3.5 w-3.5", thread.isPinned && "text-primary")} />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title={thread.isLocked ? '解锁' : '锁定'}
                          onClick={() => toggleLock(thread.id)}>
                          <Lock className={cn("h-3.5 w-3.5", thread.isLocked && "text-warning")} />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title={thread.status === 'hidden' ? '显示' : '隐藏'}
                          onClick={() => { hideThread(thread.id); toast('操作成功', 'success') }}>
                          {thread.status === 'hidden' ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="删除"
                          onClick={() => { deleteThread(thread.id); toast('已删除', 'success') }}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* User Management */}
      {tab === 'users' && (
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase">用户</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden sm:table-cell">角色</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">声誉</th>
                <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">注册时间</th>
                <th className="text-right p-3 text-xs font-semibold text-muted-foreground uppercase">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id} className="border-b border-border last:border-0 hover:bg-surface-hover transition-fast">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={u.displayName} size="sm" />
                      <div>
                        <p className="text-foreground font-medium">{u.displayName}</p>
                        <p className="text-xs text-muted-foreground">@{u.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 hidden sm:table-cell">
                    <Badge variant={u.role === 'admin' ? 'primary' : u.role === 'moderator' ? 'warning' : 'outline'}>
                      {u.role === 'admin' ? '管理员' : u.role === 'moderator' ? '版主' : '用户'}
                    </Badge>
                  </td>
                  <td className="p-3 hidden md:table-cell">
                    <span className="text-reputation font-semibold">★ {u.reputation}</span>
                  </td>
                  <td className="p-3 hidden md:table-cell text-xs text-muted-foreground">{formatDate(u.joinedAt)}</td>
                  <td className="p-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/user/${u.id}`)}>
                      查看
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reports */}
      {tab === 'reports' && (
        <div className="space-y-3">
          {[
            { id: 1, type: '垃圾内容', target: '一条可疑回复', reporter: '李四', time: '2小时前' },
            { id: 2, type: '不当言论', target: '标题含敏感词', reporter: '王五', time: '5小时前' },
            { id: 3, type: '重复发帖', target: '多次发布相同内容', reporter: '张三', time: '1天前' },
          ].map(report => (
            <div key={report.id} className="rounded-lg border border-border bg-card p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                <Flag className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{report.type}</p>
                <p className="text-xs text-muted-foreground">{report.target} · 举报人: {report.reporter} · {report.time}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => toast('已忽略', 'info')}>忽略</Button>
                <Button variant="destructive" size="sm" onClick={() => toast('已处理', 'success')}>处理</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
