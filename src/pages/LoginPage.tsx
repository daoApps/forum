import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Button, Input, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { addToast } = useToast()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      addToast({ title: '请填写所有字段', type: 'error' })
      return
    }
    setLoading(true)
    const result = login(username.trim(), password)
    if (result.success) {
      addToast({ title: '登录成功！', type: 'success' })
      navigate('/')
    } else {
      addToast({ title: result.error || '登录失败', type: 'error' })
    }
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto py-12 animate-fade-in">
      <button onClick={() => navigate('/')} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast mb-8">
        <ArrowLeft className="h-4 w-4" /> 返回首页
      </button>

      <div className="text-center mb-8">
        <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow mx-auto mb-4">
          <span className="text-xl font-bold text-primary-foreground">N</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">欢迎回来</h1>
        <p className="text-sm text-muted-foreground mt-1">登录你的 Nexus 账号</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">用户名</label>
          <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="输入用户名" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">密码</label>
          <div className="relative">
            <Input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="输入密码"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-fast"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
          {loading ? '登录中...' : '登录'}
        </Button>
      </form>

      <p className="text-sm text-muted-foreground text-center mt-6">
        还没有账号？{' '}
        <Link to="/register" className="text-primary hover:underline">立即注册</Link>
      </p>

      {/* Demo accounts */}
      <div className="mt-8 rounded-lg border border-border bg-surface p-4">
        <p className="text-xs font-semibold text-muted-foreground mb-2">演示账号</p>
        <div className="space-y-1.5 text-xs text-muted-foreground">
          <p><span className="text-foreground font-mono">admin</span> / <span className="text-foreground font-mono">admin123</span> — 管理员</p>
          <p><span className="text-foreground font-mono">zhangsan</span> / <span className="text-foreground font-mono">pass123</span> — 版主</p>
          <p><span className="text-foreground font-mono">lisi</span> / <span className="text-foreground font-mono">pass123</span> — 普通用户</p>
        </div>
      </div>
    </div>
  )
}
