import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { Button, Input, Textarea, Avatar, useToast } from '@tao/ui'
import { useAuth } from '@/context/AuthContext'

export function SettingsPage() {
  const navigate = useNavigate()
  const { user, isAuthenticated, updateProfile } = useAuth()
  const { toast } = useToast()

  const [displayName, setDisplayName] = useState(user?.displayName || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [email, setEmail] = useState(user?.email || '')

  if (!isAuthenticated || !user) {
    navigate('/login')
    return null
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!displayName.trim()) { toast('昵称不能为空', 'error'); return }
    updateProfile({ displayName: displayName.trim(), bio: bio.trim(), email: email.trim() })
    toast('个人资料已更新', 'success')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-fast">
        <ArrowLeft className="h-4 w-4" /> 返回
      </button>

      <h1 className="text-2xl font-bold text-foreground">个人设置</h1>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Avatar Preview */}
        <div className="flex items-center gap-4">
          <Avatar name={displayName || user.displayName} size="xl" />
          <div>
            <p className="text-sm font-medium text-foreground">{displayName || user.displayName}</p>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">昵称</label>
            <Input value={displayName} onChange={e => setDisplayName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">邮箱</label>
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">个人简介</label>
            <Textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="介绍一下自己..." className="min-h-[80px]" />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border">
          <Button type="submit" variant="gradient" className="gap-1.5">
            <Save className="h-4 w-4" /> 保存更改
          </Button>
        </div>
      </form>

      {/* Notification Settings */}
      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">通知设置</h2>
        {[
          { label: '回复通知', desc: '当有人回复你的帖子时发送通知' },
          { label: '提及通知', desc: '当有人在回复中提及你时发送通知' },
          { label: '投票通知', desc: '当你的内容收到投票时发送通知' },
          { label: '邮件通知', desc: '通过邮件接收重要通知' },
        ].map(item => (
          <div key={item.label} className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-smooth
                after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-foreground after:rounded-full after:h-4 after:w-4 after:transition-smooth
                peer-checked:after:translate-x-4" />
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
