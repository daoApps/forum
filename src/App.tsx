import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { ForumProvider } from '@/context/ForumContext'
import { ToastProvider } from '@tao/ui'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { ThreadPage } from '@/pages/ThreadPage'
import { CreateThreadPage } from '@/pages/CreateThreadPage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { CategoryPage } from '@/pages/CategoryPage'
import { SearchPage } from '@/pages/SearchPage'
import { AdminPage } from '@/pages/AdminPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { initializeStore } from '@/data/store'

// Initialize seed data
initializeStore()

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ForumProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/thread/:id" element={<ThreadPage />} />
                <Route path="/new" element={<CreateThreadPage />} />
                <Route path="/user/:id" element={<ProfilePage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </ForumProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}

export default App
