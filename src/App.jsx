import { useState, useEffect, useCallback } from 'react'
import { sections, navItems } from './data/content'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ContentPage from './components/ContentPage'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrollVisible, setScrollVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navigate = useCallback((sectionId) => {
    setActiveSection(sectionId)
    setSidebarOpen(false)
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const winH = document.documentElement.scrollHeight - window.innerHeight
      setProgress(winH > 0 ? (window.scrollY / winH) * 100 : 0)
      setScrollVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredNav = searchQuery
    ? navItems.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : navItems

  return (
    <>
      <Header
        onLogoClick={() => navigate('home')}
        onHamburger={() => setSidebarOpen(v => !v)}
      />

      {/* Progress bar */}
      <div className="progress-bar" style={{ left: sidebarOpen ? 0 : undefined }}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Mobile overlay */}
      <div
        className={`overlay ${sidebarOpen ? 'show' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <div className="layout">
        <Sidebar
          navItems={filteredNav}
          activeSection={activeSection}
          onNavigate={navigate}
          isOpen={sidebarOpen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="main">
          {activeSection === 'home' ? (
            <HomePage navItems={navItems} onNavigate={navigate} />
          ) : (
            <ContentPage
              sectionId={activeSection}
              html={sections[activeSection] || ''}
              navItem={navItems.find(n => n.id === activeSection)}
              onBack={() => navigate('home')}
            />
          )}
        </main>
      </div>

      {/* Scroll to top */}
      <button
        className={`scroll-top ${scrollVisible ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </>
  )
}
