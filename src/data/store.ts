// ============================================
// Nexus Forum — Seed Data & Store
// ============================================
// 注意：此文件包含演示数据，密码字段仅为占位符，不用于实际认证
// 实际用户认证应通过后端 API 完成
import { generateId } from '@tao/shared'
import type { User, Category, Tag, Thread, Reply, Notification } from '@/types'

// ---- Users ----
export const SEED_USERS: User[] = [
  {
    id: 'u1',
    username: 'admin',
    email: 'admin@nexus.dev',
    password: 'admin123',  // 演示账号密码
    displayName: '系统管理员',
    avatar: '',
    bio: 'Nexus Forum 管理员，维护社区秩序。',
    role: 'admin',
    reputation: 15200,
    badges: [
      { id: 'b1', name: '创始人', icon: '🏆', description: '论坛创始成员', earnedAt: '2024-01-01' },
      { id: 'b2', name: '金牌回答者', icon: '🥇', description: '获得100个最佳回答', earnedAt: '2024-06-15' },
    ],
    joinedAt: '2024-01-01',
    lastActiveAt: new Date().toISOString(),
    threadCount: 45,
    replyCount: 320,
    voteCount: 890,
  },
  {
    id: 'u2',
    username: 'zhangsan',
    email: 'zhang@example.com',
    password: 'pass123',  // 演示账号密码
    displayName: '张三',
    avatar: '',
    bio: '全栈开发者，热爱开源技术。专注 React 和 Node.js 开发。',
    role: 'moderator',
    reputation: 8750,
    badges: [
      { id: 'b3', name: '版主', icon: '🛡️', description: '社区版主', earnedAt: '2024-03-01' },
      { id: 'b4', name: '热心助人', icon: '❤️', description: '回答超过200个问题', earnedAt: '2024-09-10' },
    ],
    joinedAt: '2024-02-15',
    lastActiveAt: new Date().toISOString(),
    threadCount: 28,
    replyCount: 215,
    voteCount: 560,
  },
  {
    id: 'u3',
    username: 'lisi',
    email: 'li@example.com',
    password: 'pass123',  // 演示账号密码
    displayName: '李四',
    avatar: '',
    bio: '前端工程师，对UI设计有独到见解。',
    role: 'user',
    reputation: 3200,
    badges: [
      { id: 'b5', name: '早鸟', icon: '🐦', description: '前100名注册用户', earnedAt: '2024-02-20' },
    ],
    joinedAt: '2024-02-20',
    lastActiveAt: new Date().toISOString(),
    threadCount: 15,
    replyCount: 98,
    voteCount: 210,
  },
  {
    id: 'u4',
    username: 'wangwu',
    email: 'wang@example.com',
    password: 'pass123',  // 演示账号密码
    displayName: '王五',
    avatar: '',
    bio: 'DevOps 工程师，擅长容器化和CI/CD。',
    role: 'user',
    reputation: 1800,
    badges: [],
    joinedAt: '2024-04-10',
    lastActiveAt: new Date().toISOString(),
    threadCount: 12,
    replyCount: 67,
    voteCount: 145,
  },
  {
    id: 'u5',
    username: 'xiaoming',
    email: 'xm@example.com',
    password: 'pass123',  // 演示账号密码
    displayName: '小明',
    avatar: '',
    bio: '计算机科学在读研究生，对机器学习感兴趣。',
    role: 'user',
    reputation: 650,
    badges: [],
    joinedAt: '2024-06-01',
    lastActiveAt: new Date().toISOString(),
    threadCount: 8,
    replyCount: 42,
    voteCount: 78,
  },
]

// ---- Categories ----
export const SEED_CATEGORIES: Category[] = [
  { id: 'c1', name: '技术讨论', slug: 'tech', description: '编程语言、框架、工具等技术话题', icon: '💻', color: 'hsl(262 83% 58%)', threadCount: 0, order: 1 },
  { id: 'c2', name: '问答求助', slug: 'qa', description: '遇到问题？在这里寻求帮助', icon: '❓', color: 'hsl(217 91% 60%)', threadCount: 0, order: 2 },
  { id: 'c3', name: '项目展示', slug: 'showcase', description: '展示你的项目和作品', icon: '🚀', color: 'hsl(152 76% 42%)', threadCount: 0, order: 3 },
  { id: 'c4', name: '职业发展', slug: 'career', description: '职业规划、面试经验、行业动态', icon: '📈', color: 'hsl(38 92% 50%)', threadCount: 0, order: 4 },
  { id: 'c5', name: '开源生态', slug: 'opensource', description: '开源项目推荐、贡献指南', icon: '🌐', color: 'hsl(330 81% 60%)', threadCount: 0, order: 5 },
  { id: 'c6', name: '公告通知', slug: 'announcements', description: '社区公告和重要通知', icon: '📢', color: 'hsl(45 93% 58%)', threadCount: 0, order: 6 },
]

// ---- Tags ----
export const SEED_TAGS: Tag[] = [
  { id: 't1', name: 'React', slug: 'react', usageCount: 42 },
  { id: 't2', name: 'TypeScript', slug: 'typescript', usageCount: 38 },
  { id: 't3', name: 'Python', slug: 'python', usageCount: 35 },
  { id: 't4', name: 'Node.js', slug: 'nodejs', usageCount: 28 },
  { id: 't5', name: 'Docker', slug: 'docker', usageCount: 22 },
  { id: 't6', name: 'CSS', slug: 'css', usageCount: 20 },
  { id: 't7', name: '机器学习', slug: 'ml', usageCount: 18 },
  { id: 't8', name: 'Rust', slug: 'rust', usageCount: 15 },
  { id: 't9', name: 'Go', slug: 'go', usageCount: 14 },
  { id: 't10', name: 'Vue', slug: 'vue', usageCount: 25 },
  { id: 't11', name: '数据库', slug: 'database', usageCount: 19 },
  { id: 't12', name: 'Linux', slug: 'linux', usageCount: 16 },
]

const now = new Date()
function daysAgo(d: number) {
  return new Date(now.getTime() - d * 86400000).toISOString()
}
function hoursAgo(h: number) {
  return new Date(now.getTime() - h * 3600000).toISOString()
}

// ---- Threads ----
export const SEED_THREADS: Thread[] = [
  {
    id: 'th1', title: 'React 19 中的新特性和迁移指南',
    content: `## React 19 带来了哪些重大变化？\n\nReact 19 已经正式发布，带来了很多令人兴奋的新特性。作为一个一直关注 React 生态的开发者，我整理了一份详细的迁移指南。\n\n### 主要新特性\n\n1. **React Compiler** — 自动优化组件性能，不再需要手动 useMemo/useCallback\n2. **Actions** — 全新的表单处理方式，支持异步操作\n3. **use() Hook** — 在渲染时读取 Promise 和 Context\n4. **Server Components** — 更成熟的服务端组件支持\n\n### 迁移注意事项\n\n- 移除了 forwardRef（ref 现在作为普通 prop）\n- useContext 被新的 use(Context) 替代\n- 新增 useOptimistic 和 useFormStatus\n\n大家在迁移过程中遇到了哪些问题？欢迎分享经验！`,
    authorId: 'u2', categoryId: 'c1', tags: ['t1', 't2'],
    createdAt: hoursAgo(3), updatedAt: hoursAgo(1), viewCount: 1256, replyCount: 0,
    upvotes: ['u1', 'u3', 'u4', 'u5'], downvotes: [],
    isPinned: true, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
  {
    id: 'th2', title: '如何在 TypeScript 中优雅地处理错误？',
    content: `最近在重构项目的错误处理逻辑，想请教大家在 TypeScript 中有哪些最佳实践。\n\n目前我遇到的问题：\n\n1. try-catch 会丢失类型信息\n2. 多层异步调用的错误传递很混乱\n3. 自定义错误类型的定义和使用\n\n我目前尝试过 Result 模式（参考 Rust），但写起来有些冗余。有没有更好的方案？\n\n\`\`\`typescript\ntype Result<T, E = Error> = \n  | { success: true; data: T }\n  | { success: false; error: E }\n\nasync function fetchUser(id: string): Promise<Result<User>> {\n  try {\n    const user = await api.getUser(id)\n    return { success: true, data: user }\n  } catch (e) {\n    return { success: false, error: e as Error }\n  }\n}\n\`\`\`\n\n请问大家有什么更好的建议吗？`,
    authorId: 'u3', categoryId: 'c2', tags: ['t2'],
    createdAt: hoursAgo(8), updatedAt: hoursAgo(2), viewCount: 892, replyCount: 0,
    upvotes: ['u1', 'u2', 'u5'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: true, bestReplyId: 'r2', status: 'active',
  },
  {
    id: 'th3', title: '分享：我用 Rust 重写了公司的核心服务，性能提升了 10 倍',
    content: `大家好！今天来分享一下我们团队把一个关键的数据处理服务从 Python 迁移到 Rust 的经历。\n\n### 背景\n\n我们有一个实时数据处理管道，每天处理约 5000 万条记录。Python 版本的延迟已经无法满足 SLA 要求。\n\n### 重写过程\n\n- 使用 tokio 进行异步 I/O 处理\n- 利用 serde 进行高效序列化/反序列化\n- 通过 rayon 实现 CPU 密集型任务的并行计算\n\n### 成果\n\n| 指标 | Python | Rust | 提升 |\n|------|--------|------|------|\n| P99 延迟 | 450ms | 38ms | 11.8x |\n| 吞吐量 | 2K/s | 25K/s | 12.5x |\n| 内存占用 | 2.1GB | 180MB | 11.7x |\n\n有同类经历的朋友欢迎交流！`,
    authorId: 'u4', categoryId: 'c3', tags: ['t8', 't3'],
    createdAt: daysAgo(1), updatedAt: daysAgo(1), viewCount: 2340, replyCount: 0,
    upvotes: ['u1', 'u2', 'u3', 'u5'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
  {
    id: 'th4', title: 'Docker Compose 多服务部署遇到网络问题',
    content: `在用 Docker Compose 部署微服务架构时遇到了容器间网络通信的问题。\n\n**环境信息：**\n- Docker Desktop 4.25\n- docker-compose v2\n- 3 个服务：API Gateway、Auth Service、User Service\n\n**问题描述：**\nAPI Gateway 无法通过服务名解析到其他容器，一直报 \`ECONNREFUSED\` 错误。\n\n尝试过的方案：\n1. 明确指定 networks 配置\n2. 使用 links（已被标记为 legacy）\n3. 检查了 depends_on 配置\n\n有经验的朋友能帮忙看看吗？`,
    authorId: 'u5', categoryId: 'c2', tags: ['t5', 't4'],
    createdAt: daysAgo(2), updatedAt: hoursAgo(12), viewCount: 567, replyCount: 0,
    upvotes: ['u2', 'u4'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: true, bestReplyId: 'r5', status: 'active',
  },
  {
    id: 'th5', title: '2025 前端技术趋势预测和学习路线图',
    content: `新的一年开始了，来聊聊前端技术的发展趋势和学习建议。\n\n### 我的观察\n\n**持续火热：**\n- React Server Components 生态逐渐成熟\n- TypeScript 已经成为事实标准\n- Tailwind CSS 持续增长\n\n**新兴趋势：**\n- Bun 运行时挑战 Node.js 的地位\n- WASM 在前端的应用场景扩大\n- AI 辅助编程工具改变开发流程\n\n**值得关注：**\n- Signals 响应式编程模式\n- CSS 新特性（Container Queries、View Transitions）\n- Edge Computing\n\n大家觉得 2025 年还有哪些技术值得关注？`,
    authorId: 'u1', categoryId: 'c1', tags: ['t1', 't2', 't6'],
    createdAt: daysAgo(3), updatedAt: daysAgo(2), viewCount: 3120, replyCount: 0,
    upvotes: ['u2', 'u3', 'u4', 'u5'], downvotes: [],
    isPinned: true, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
  {
    id: 'th6', title: '机器学习入门：从零开始实现一个推荐系统',
    content: `写了一个入门级教程，教大家如何用 Python 从零搭建一个简单的协同过滤推荐系统。\n\n### 目标\n构建一个能为用户推荐电影的系统。\n\n### 技术栈\n- Python 3.12\n- NumPy + Pandas\n- scikit-learn\n\n### 核心算法\n使用基于用户的协同过滤（User-based CF），计算用户间的余弦相似度，然后为目标用户推荐相似用户喜欢但目标用户还没看过的项目。\n\n完整代码和数据集已经放在 GitHub 上，欢迎 Star！`,
    authorId: 'u5', categoryId: 'c1', tags: ['t3', 't7'],
    createdAt: daysAgo(5), updatedAt: daysAgo(4), viewCount: 1890, replyCount: 0,
    upvotes: ['u1', 'u2', 'u3'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
  {
    id: 'th7', title: '面试分享：大厂前端面试常见问题总结',
    content: `最近面试了几家大厂，总结一下遇到的高频面试题。\n\n### 一面（技术基础）\n1. 事件循环机制详解\n2. React Fiber 架构原理\n3. HTTP/2 vs HTTP/3 的区别\n4. 手写 Promise.all\n\n### 二面（系统设计）\n1. 设计一个前端监控 SDK\n2. 大文件上传方案\n3. 虚拟列表实现原理\n\n### 三面（项目深度）\n1. 性能优化的具体案例\n2. 团队协作中的技术选型决策\n3. 复杂状态管理的实践\n\n希望对正在准备面试的朋友有帮助！`,
    authorId: 'u3', categoryId: 'c4', tags: ['t1', 't2'],
    createdAt: daysAgo(7), updatedAt: daysAgo(6), viewCount: 4560, replyCount: 0,
    upvotes: ['u1', 'u2', 'u4', 'u5'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
  {
    id: 'th8', title: '推荐几个优质的 Go 语言开源项目',
    content: `整理了一些我个人觉得值得学习的 Go 开源项目：\n\n1. **Caddy** — 自动 HTTPS 的 Web 服务器\n2. **Fiber** — 受 Express 启发的 Web 框架\n3. **Bubbletea** — TUI 框架，做终端应用神器\n4. **GORM** — ORM 库，Go 版本的 SQLAlchemy\n5. **Air** — 热重载工具\n\n大家有其他推荐吗？`,
    authorId: 'u4', categoryId: 'c5', tags: ['t9'],
    createdAt: daysAgo(10), updatedAt: daysAgo(9), viewCount: 980, replyCount: 0,
    upvotes: ['u1', 'u3'], downvotes: [],
    isPinned: false, isLocked: false, isSolved: false, bestReplyId: null, status: 'active',
  },
]

// ---- Replies ----
export const SEED_REPLIES: Reply[] = [
  {
    id: 'r1', threadId: 'th1', content: 'React Compiler 确实是最令人期待的特性！我们项目中有大量的 useMemo 和 useCallback，迁移后代码清爽了很多。不过要注意，Compiler 对某些复杂的副作用模式支持还不完善。',
    authorId: 'u3', createdAt: hoursAgo(2), updatedAt: hoursAgo(2),
    upvotes: ['u1', 'u2', 'u5'], downvotes: [], parentReplyId: null, isBestAnswer: false, status: 'active',
  },
  {
    id: 'r2', threadId: 'th2', content: `推荐使用 \`neverthrow\` 这个库，它提供了完整的 Result 类型实现，而且支持链式调用：\n\n\`\`\`typescript\nimport { ok, err, Result } from 'neverthrow'\n\nconst fetchUser = (id: string): ResultAsync<User, ApiError> =>\n  ResultAsync.fromPromise(\n    api.getUser(id),\n    (e) => new ApiError('FETCH_FAILED', e)\n  )\n\n// 链式处理\nconst result = await fetchUser('123')\n  .map(user => user.name)\n  .mapErr(e => e.message)\n\nresult.match(\n  name => console.log(name),\n  error => console.error(error)\n)\n\`\`\`\n\n比手写 Result 类型优雅多了，而且类型推导非常完善。`,
    authorId: 'u2', createdAt: hoursAgo(6), updatedAt: hoursAgo(6),
    upvotes: ['u1', 'u3', 'u4', 'u5'], downvotes: [], parentReplyId: null, isBestAnswer: true, status: 'active',
  },
  {
    id: 'r3', threadId: 'th2', content: '我们团队用的是 Effect-TS，虽然学习曲线陡峭一些，但在大型项目中错误处理能力非常强大。它的 Effect 类型系统可以在类型层面追踪所有可能的错误。',
    authorId: 'u4', createdAt: hoursAgo(4), updatedAt: hoursAgo(4),
    upvotes: ['u2'], downvotes: [], parentReplyId: null, isBestAnswer: false, status: 'active',
  },
  {
    id: 'r4', threadId: 'th3', content: '太厉害了！请问你们迁移过程中最大的挑战是什么？Rust 的学习曲线对团队来说是不是很陡峭？另外，生态系统方面有没有遇到缺少某些库的情况？',
    authorId: 'u3', createdAt: daysAgo(1), updatedAt: daysAgo(1),
    upvotes: ['u1', 'u5'], downvotes: [], parentReplyId: null, isBestAnswer: false, status: 'active',
  },
  {
    id: 'r5', threadId: 'th4', content: `这个问题大概率是因为容器启动顺序导致的。\`depends_on\` 只保证启动顺序，不保证服务就绪。建议：\n\n1. 在 API Gateway 中加入健康检查重试逻辑\n2. 使用 \`healthcheck\` 配置：\n\n\`\`\`yaml\nservices:\n  auth-service:\n    healthcheck:\n      test: ["CMD", "curl", "-f", "http://localhost:3001/health"]\n      interval: 10s\n      timeout: 5s\n      retries: 5\n  api-gateway:\n    depends_on:\n      auth-service:\n        condition: service_healthy\n\`\`\`\n\n另外确认所有服务都在同一个 network 中。`,
    authorId: 'u2', createdAt: hoursAgo(18), updatedAt: hoursAgo(18),
    upvotes: ['u1', 'u4', 'u5'], downvotes: [], parentReplyId: null, isBestAnswer: true, status: 'active',
  },
  {
    id: 'r6', threadId: 'th1', content: '补充一点，迁移时要特别注意 useEffect 的行为变化。React 19 对副作用的清理机制做了改进，一些依赖 effect 执行时机的代码可能需要调整。',
    authorId: 'u1', createdAt: hoursAgo(1), updatedAt: hoursAgo(1),
    upvotes: ['u2', 'u3'], downvotes: [], parentReplyId: 'r1', isBestAnswer: false, status: 'active',
  },
  {
    id: 'r7', threadId: 'th5', content: '我觉得 HTMX 也值得关注，虽然它不算新技术，但"少写 JavaScript"的理念在很多场景下确实有用。配合 Go/Python 后端使用体验很好。',
    authorId: 'u4', createdAt: daysAgo(2), updatedAt: daysAgo(2),
    upvotes: ['u1', 'u5'], downvotes: [], parentReplyId: null, isBestAnswer: false, status: 'active',
  },
  {
    id: 'r8', threadId: 'th7', content: '感谢分享！想问下系统设计面的「前端监控 SDK」大概要答到什么深度？需要涉及到数据上报策略和采样率吗？',
    authorId: 'u5', createdAt: daysAgo(6), updatedAt: daysAgo(6),
    upvotes: ['u3'], downvotes: [], parentReplyId: null, isBestAnswer: false, status: 'active',
  },
]

// ---- Notifications ----
export const SEED_NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u2', type: 'reply', message: '李四 回复了你的主题「React 19 中的新特性和迁移指南」', link: '/thread/th1', isRead: false, createdAt: hoursAgo(2), fromUserId: 'u3' },
  { id: 'n2', userId: 'u3', type: 'best_answer', message: '你的回答被标记为最佳回答！', link: '/thread/th2', isRead: false, createdAt: hoursAgo(5), fromUserId: 'u3' },
  { id: 'n3', userId: 'u5', type: 'vote', message: '你的帖子收到了一个赞', link: '/thread/th4', isRead: true, createdAt: hoursAgo(10), fromUserId: 'u2' },
]

// ============================================
// LocalStorage Store
// ============================================
const STORE_KEYS = {
  users: 'nexus_users',
  threads: 'nexus_threads',
  replies: 'nexus_replies',
  categories: 'nexus_categories',
  tags: 'nexus_tags',
  notifications: 'nexus_notifications',
  currentUser: 'nexus_current_user',
  initialized: 'nexus_initialized',
}

function getItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch { return null }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function initializeStore(): void {
  // 每次页面加载都重置存储，确保演示账号密码正确
  Object.values(STORE_KEYS).forEach(k => localStorage.removeItem(k))

  // Update thread reply counts
  const threads = [...SEED_THREADS]
  threads.forEach(t => {
    t.replyCount = SEED_REPLIES.filter(r => r.threadId === t.id).length
  })
  // Update category thread counts
  const categories = [...SEED_CATEGORIES]
  categories.forEach(c => {
    c.threadCount = threads.filter(t => t.categoryId === c.id).length
  })

  setItem(STORE_KEYS.users, SEED_USERS)
  setItem(STORE_KEYS.threads, threads)
  setItem(STORE_KEYS.replies, SEED_REPLIES)
  setItem(STORE_KEYS.categories, categories)
  setItem(STORE_KEYS.tags, SEED_TAGS)
  setItem(STORE_KEYS.notifications, SEED_NOTIFICATIONS)
  localStorage.setItem(STORE_KEYS.initialized, 'true')
}

export function resetStore(): void {
  Object.values(STORE_KEYS).forEach(k => localStorage.removeItem(k))
  initializeStore()
}

// ---- CRUD Operations ----

export const store = {
  // Users
  getUsers: (): User[] => getItem<User[]>(STORE_KEYS.users) || [],
  getUser: (id: string): User | undefined => store.getUsers().find(u => u.id === id),
  getUserByUsername: (username: string): User | undefined => store.getUsers().find(u => u.username === username),
  saveUser: (user: User): void => {
    const users = store.getUsers()
    const idx = users.findIndex(u => u.id === user.id)
    if (idx >= 0) users[idx] = user; else users.push(user)
    setItem(STORE_KEYS.users, users)
  },

  // Threads
  getThreads: (): Thread[] => getItem<Thread[]>(STORE_KEYS.threads) || [],
  getThread: (id: string): Thread | undefined => store.getThreads().find(t => t.id === id),
  saveThread: (thread: Thread): void => {
    const threads = store.getThreads()
    const idx = threads.findIndex(t => t.id === thread.id)
    if (idx >= 0) threads[idx] = thread; else threads.push(thread)
    setItem(STORE_KEYS.threads, threads)
  },
  deleteThread: (id: string): void => {
    setItem(STORE_KEYS.threads, store.getThreads().filter(t => t.id !== id))
    setItem(STORE_KEYS.replies, store.getReplies().filter(r => r.threadId !== id))
  },

  // Replies
  getReplies: (): Reply[] => getItem<Reply[]>(STORE_KEYS.replies) || [],
  getRepliesByThread: (threadId: string): Reply[] => store.getReplies().filter(r => r.threadId === threadId),
  saveReply: (reply: Reply): void => {
    const replies = store.getReplies()
    const idx = replies.findIndex(r => r.id === reply.id)
    if (idx >= 0) replies[idx] = reply; else replies.push(reply)
    setItem(STORE_KEYS.replies, replies)
  },
  deleteReply: (id: string): void => {
    setItem(STORE_KEYS.replies, store.getReplies().filter(r => r.id !== id))
  },

  // Categories
  getCategories: (): Category[] => getItem<Category[]>(STORE_KEYS.categories) || [],
  getCategory: (id: string): Category | undefined => store.getCategories().find(c => c.id === id),

  // Tags
  getTags: (): Tag[] => getItem<Tag[]>(STORE_KEYS.tags) || [],
  getTag: (id: string): Tag | undefined => store.getTags().find(t => t.id === id),
  saveTags: (tags: Tag[]): void => setItem(STORE_KEYS.tags, tags),

  // Notifications
  getNotifications: (userId: string): Notification[] =>
    (getItem<Notification[]>(STORE_KEYS.notifications) || []).filter(n => n.userId === userId),
  addNotification: (notification: Notification): void => {
    const all = getItem<Notification[]>(STORE_KEYS.notifications) || []
    all.unshift(notification)
    setItem(STORE_KEYS.notifications, all)
  },
  markNotificationRead: (id: string): void => {
    const all = getItem<Notification[]>(STORE_KEYS.notifications) || []
    const n = all.find(n => n.id === id)
    if (n) n.isRead = true
    setItem(STORE_KEYS.notifications, all)
  },
  markAllNotificationsRead: (userId: string): void => {
    const all = getItem<Notification[]>(STORE_KEYS.notifications) || []
    all.filter(n => n.userId === userId).forEach(n => n.isRead = true)
    setItem(STORE_KEYS.notifications, all)
  },

  // Auth
  getCurrentUserId: (): string | null => localStorage.getItem(STORE_KEYS.currentUser),
  setCurrentUserId: (id: string | null): void => {
    if (id) localStorage.setItem(STORE_KEYS.currentUser, id)
    else localStorage.removeItem(STORE_KEYS.currentUser)
  },

  // Search
  searchThreads: (query: string): Thread[] => {
    const q = query.toLowerCase()
    return store.getThreads().filter(t =>
      t.status === 'active' &&
      (t.title.toLowerCase().includes(q) || t.content.toLowerCase().includes(q))
    )
  },
}
