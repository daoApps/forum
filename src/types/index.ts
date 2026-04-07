// ============================================
// Nexus Forum — Type Definitions
// ============================================

export type UserRole = 'user' | 'moderator' | 'admin'

export interface User {
  id: string
  username: string
  email: string
  password: string // hashed in real app
  displayName: string
  avatar: string
  bio: string
  role: UserRole
  reputation: number
  badges: Badge[]
  joinedAt: string
  lastActiveAt: string
  threadCount: number
  replyCount: number
  voteCount: number
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earnedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  color: string
  threadCount: number
  order: number
}

export interface Tag {
  id: string
  name: string
  slug: string
  usageCount: number
}

export interface Thread {
  id: string
  title: string
  content: string
  authorId: string
  categoryId: string
  tags: string[] // tag ids
  createdAt: string
  updatedAt: string
  viewCount: number
  replyCount: number
  upvotes: string[] // user ids
  downvotes: string[] // user ids
  isPinned: boolean
  isLocked: boolean
  isSolved: boolean
  bestReplyId: string | null
  status: 'active' | 'closed' | 'hidden'
}

export interface Reply {
  id: string
  threadId: string
  content: string
  authorId: string
  createdAt: string
  updatedAt: string
  upvotes: string[] // user ids
  downvotes: string[] // user ids
  parentReplyId: string | null
  isBestAnswer: boolean
  status: 'active' | 'hidden'
}

export interface Notification {
  id: string
  userId: string
  type: 'reply' | 'mention' | 'vote' | 'badge' | 'best_answer'
  message: string
  link: string
  isRead: boolean
  createdAt: string
  fromUserId: string
}

export interface SearchResult {
  threads: Thread[]
  totalCount: number
}

// Vote direction
export type VoteDirection = 'up' | 'down' | null

// Sort options
export type ThreadSortBy = 'latest' | 'popular' | 'most_voted' | 'unanswered'
export type ReplySortBy = 'votes' | 'latest' | 'oldest'
