import React, { createContext, useContext, useState, useCallback } from 'react'
import type { Thread, Reply, Category, Tag, Notification, VoteDirection } from '@/types'
import { store } from '@/data/store'
import { generateId } from '@tao/shared'
import { useAuth } from './AuthContext'

interface ForumContextType {
  threads: Thread[]
  categories: Category[]
  tags: Tag[]
  refreshThreads: () => void
  createThread: (data: { title: string; content: string; categoryId: string; tags: string[] }) => Thread | null
  voteThread: (threadId: string, direction: VoteDirection) => void
  getThreadVote: (threadId: string) => VoteDirection
  getReplies: (threadId: string) => Reply[]
  createReply: (threadId: string, content: string, parentReplyId?: string | null) => Reply | null
  voteReply: (replyId: string, direction: VoteDirection) => void
  getReplyVote: (replyId: string) => VoteDirection
  markBestAnswer: (threadId: string, replyId: string) => void
  searchThreads: (query: string) => Thread[]
  notifications: Notification[]
  unreadCount: number
  markNotificationRead: (id: string) => void
  markAllRead: () => void
  deleteThread: (id: string) => void
  deleteReply: (id: string) => void
  togglePin: (threadId: string) => void
  toggleLock: (threadId: string) => void
  hideThread: (threadId: string) => void
}

const ForumContext = createContext<ForumContextType | null>(null)

export function ForumProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [threads, setThreads] = useState<Thread[]>(store.getThreads())
  const [categories] = useState<Category[]>(store.getCategories())
  const [tags] = useState<Tag[]>(store.getTags())
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [, setRefreshKey] = useState(0)

  React.useEffect(() => {
    if (user) {
      setNotifications(store.getNotifications(user.id))
    } else {
      setNotifications([])
    }
  }, [user])

  const refreshThreads = useCallback(() => {
    setThreads(store.getThreads())
    setRefreshKey(k => k + 1)
  }, [])

  const createThread = useCallback((data: { title: string; content: string; categoryId: string; tags: string[] }) => {
    if (!user) return null
    const thread: Thread = {
      id: generateId(),
      title: data.title,
      content: data.content,
      authorId: user.id,
      categoryId: data.categoryId,
      tags: data.tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewCount: 0,
      replyCount: 0,
      upvotes: [],
      downvotes: [],
      isPinned: false,
      isLocked: false,
      isSolved: false,
      bestReplyId: null,
      status: 'active',
    }
    store.saveThread(thread)
    // Update user stats
    const u = store.getUser(user.id)
    if (u) { u.threadCount += 1; u.reputation += 5; store.saveUser(u) }
    refreshThreads()
    return thread
  }, [user, refreshThreads])

  const voteThread = useCallback((threadId: string, direction: VoteDirection) => {
    if (!user) return
    const thread = store.getThread(threadId)
    if (!thread) return

    // Remove existing votes
    thread.upvotes = thread.upvotes.filter(id => id !== user.id)
    thread.downvotes = thread.downvotes.filter(id => id !== user.id)

    if (direction === 'up') thread.upvotes.push(user.id)
    else if (direction === 'down') thread.downvotes.push(user.id)

    store.saveThread(thread)

    // Update author reputation
    const author = store.getUser(thread.authorId)
    if (author && author.id !== user.id) {
      if (direction === 'up') author.reputation += 10
      else if (direction === 'down') author.reputation = Math.max(0, author.reputation - 2)
      store.saveUser(author)
    }

    refreshThreads()
  }, [user, refreshThreads])

  const getThreadVote = useCallback((threadId: string): VoteDirection => {
    if (!user) return null
    const thread = store.getThread(threadId)
    if (!thread) return null
    if (thread.upvotes.includes(user.id)) return 'up'
    if (thread.downvotes.includes(user.id)) return 'down'
    return null
  }, [user])

  const getReplies = useCallback((threadId: string): Reply[] => {
    return store.getRepliesByThread(threadId).filter(r => r.status === 'active')
  }, [])

  const createReply = useCallback((threadId: string, content: string, parentReplyId?: string | null) => {
    if (!user) return null
    const reply: Reply = {
      id: generateId(),
      threadId,
      content,
      authorId: user.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      upvotes: [],
      downvotes: [],
      parentReplyId: parentReplyId || null,
      isBestAnswer: false,
      status: 'active',
    }
    store.saveReply(reply)

    // Update thread
    const thread = store.getThread(threadId)
    if (thread) {
      thread.replyCount += 1
      thread.updatedAt = new Date().toISOString()
      store.saveThread(thread)

      // Notify thread author
      if (thread.authorId !== user.id) {
        store.addNotification({
          id: generateId(),
          userId: thread.authorId,
          type: 'reply',
          message: `${user.displayName} 回复了你的主题「${thread.title}」`,
          link: `/thread/${thread.id}`,
          isRead: false,
          createdAt: new Date().toISOString(),
          fromUserId: user.id,
        })
      }
    }

    // Update user stats
    const u = store.getUser(user.id)
    if (u) { u.replyCount += 1; u.reputation += 2; store.saveUser(u) }

    refreshThreads()
    return reply
  }, [user, refreshThreads])

  const voteReply = useCallback((replyId: string, direction: VoteDirection) => {
    if (!user) return
    const replies = store.getReplies()
    const reply = replies.find(r => r.id === replyId)
    if (!reply) return

    reply.upvotes = reply.upvotes.filter(id => id !== user.id)
    reply.downvotes = reply.downvotes.filter(id => id !== user.id)

    if (direction === 'up') reply.upvotes.push(user.id)
    else if (direction === 'down') reply.downvotes.push(user.id)

    store.saveReply(reply)

    const author = store.getUser(reply.authorId)
    if (author && author.id !== user.id) {
      if (direction === 'up') author.reputation += 10
      else if (direction === 'down') author.reputation = Math.max(0, author.reputation - 2)
      store.saveUser(author)
    }
    setRefreshKey(k => k + 1)
  }, [user])

  const getReplyVote = useCallback((replyId: string): VoteDirection => {
    if (!user) return null
    const replies = store.getReplies()
    const reply = replies.find(r => r.id === replyId)
    if (!reply) return null
    if (reply.upvotes.includes(user.id)) return 'up'
    if (reply.downvotes.includes(user.id)) return 'down'
    return null
  }, [user])

  const markBestAnswer = useCallback((threadId: string, replyId: string) => {
    if (!user) return
    const thread = store.getThread(threadId)
    if (!thread || thread.authorId !== user.id) return

    // Clear previous best answer
    const replies = store.getRepliesByThread(threadId)
    replies.forEach(r => {
      if (r.isBestAnswer) { r.isBestAnswer = false; store.saveReply(r) }
    })

    // Set new best answer
    const reply = replies.find(r => r.id === replyId)
    if (reply) {
      reply.isBestAnswer = true
      store.saveReply(reply)
      thread.bestReplyId = replyId
      thread.isSolved = true
      store.saveThread(thread)

      // Award reputation
      const author = store.getUser(reply.authorId)
      if (author) { author.reputation += 25; store.saveUser(author) }

      // Notify
      if (reply.authorId !== user.id) {
        store.addNotification({
          id: generateId(),
          userId: reply.authorId,
          type: 'best_answer',
          message: `你的回答被标记为「${thread.title}」的最佳回答！`,
          link: `/thread/${threadId}`,
          isRead: false,
          createdAt: new Date().toISOString(),
          fromUserId: user.id,
        })
      }
    }
    refreshThreads()
  }, [user, refreshThreads])

  const searchResults = useCallback((query: string): Thread[] => {
    return store.searchThreads(query)
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    store.markNotificationRead(id)
    if (user) setNotifications(store.getNotifications(user.id))
  }, [user])

  const markAllRead = useCallback(() => {
    if (!user) return
    store.markAllNotificationsRead(user.id)
    setNotifications(store.getNotifications(user.id))
  }, [user])

  const deleteThread = useCallback((id: string) => {
    store.deleteThread(id)
    refreshThreads()
  }, [refreshThreads])

  const deleteReply = useCallback((id: string) => {
    store.deleteReply(id)
    setRefreshKey(k => k + 1)
  }, [])

  const togglePin = useCallback((threadId: string) => {
    const thread = store.getThread(threadId)
    if (!thread) return
    thread.isPinned = !thread.isPinned
    store.saveThread(thread)
    refreshThreads()
  }, [refreshThreads])

  const toggleLock = useCallback((threadId: string) => {
    const thread = store.getThread(threadId)
    if (!thread) return
    thread.isLocked = !thread.isLocked
    store.saveThread(thread)
    refreshThreads()
  }, [refreshThreads])

  const hideThread = useCallback((threadId: string) => {
    const thread = store.getThread(threadId)
    if (!thread) return
    thread.status = 'hidden'
    store.saveThread(thread)
    refreshThreads()
  }, [refreshThreads])

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <ForumContext.Provider value={{
      threads, categories, tags, refreshThreads,
      createThread, voteThread, getThreadVote,
      getReplies, createReply, voteReply, getReplyVote, markBestAnswer,
      searchThreads: searchResults,
      notifications, unreadCount, markNotificationRead, markAllRead,
      deleteThread, deleteReply, togglePin, toggleLock, hideThread,
    }}>
      {children}
    </ForumContext.Provider>
  )
}

export function useForum() {
  const ctx = useContext(ForumContext)
  if (!ctx) throw new Error('useForum must be used within ForumProvider')
  return ctx
}
