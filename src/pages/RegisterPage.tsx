import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Button, Input, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'

export function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const { addToast } = useToast()
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '', displayName: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password || !form.displayName) {
      addToast({ title: '请填写所有必填字段', type: 'error' }); return
    }
    if (form.password.length < 6) {
      addToast({ title: '密码至少6个字符', type: 'error' }); return
    }
    if (form.password !== form.confirmPassword) {
      addToast({ title: '两次密码不一致', type: 'error' }); return
    }
    if (!form.email.includes('@')) {
      addToast({ title: '请输入有效邮箱', type: 'error' }); return
    }

    setLoading(true)
    const result = register({
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
      displayName: form.displayName.trim(),
    })
    if (result.success) {
      addToast({ title: '注册成功！欢迎加入 Nexus', type: 'success' })
      navigate('/')
    } else {
      addToast({ title: result.error || '注册失败', type: 'error' })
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
        <h1 className="text-2xl font-bold text-foreground">加入 Nexus 社区</h1>
        <p className="text-sm text-muted-foreground mt-1">创建你的账号，开始分享</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">昵称 *</label>
          <Input value={form.displayName} onChange={e => update('displayName', e.target.value)} placeholder="你的显示名称" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">用户名 *</label>
          <Input value={form.username} onChange={e => update('username', e.target.value)} placeholder="唯一的用户名" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">邮箱 *</label>
          <Input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="your@email.com" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">密码 *</label>
          <div className="relative">
            <Input
              type={showPw ? 'text' : 'password'}
              value={form.password}
              onChange={e => update('password', e.target.value)}
              placeholder="至少6个字符"
            />
            <button type="button" onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-fast">
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">确认密码 *</label>
          <Input
            type="password"
            value={form.confirmPassword}
            onChange={e => update('confirmPassword', e.target.value)}
            placeholder="再次输入密码"
          />
        </div>

        <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
          {loading ? '注册中...' : '创建账号'}
        </Button>
      </form>

      <p className="text-sm text-muted-foreground text-center mt-6">
        已有账号？{' '}
        <Link to="/login" className="text-primary hover:underline">立即登录</Link>
      </p>
    </div>
  )
}
