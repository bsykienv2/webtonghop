import { useState, CSSProperties } from 'react'
import Author    from './components/Author'
import Websites  from './components/Websites'
import Videos    from './components/Videos'
import Documents from './components/Documents'
import Games     from './components/Games'

const TABS = [
  { id: 'author',    label: 'Tác Giả',    icon: '👤' },
  { id: 'websites',  label: 'Trang Web',   icon: '🌐' },
  { id: 'videos',    label: 'Video',       icon: '🎬' },
  { id: 'documents', label: 'Tài Liệu',   icon: '📄' },
  { id: 'games',     label: 'Trò Chơi',   icon: '🎮' },
] as const

type TabId = typeof TABS[number]['id']

export default function App() {
  const [active, setActive] = useState<TabId>('author')

  const content: Record<TabId, JSX.Element> = {
    author: <Author />, websites: <Websites />, videos: <Videos />,
    documents: <Documents />, games: <Games />,
  }

  return (
    <div>
      {/* ── Header ── */}
      <header style={s.header}>
        <div style={s.headerInner}>
          <div style={s.logo}>
            <span style={{ animation: 'spin 8s linear infinite', display: 'inline-block', color: '#5eead4' }}>✦</span>
            <span style={s.logoText}>NHP Blog</span>
          </div>
          <p style={{ color: '#99f6e4', fontSize: '0.95rem', fontWeight: 300 }}>
            Chia sẻ kiến thức · Kết nối cộng đồng
          </p>
        </div>
        <svg viewBox="0 0 1200 60" style={{ display:'block', width:'100%', height:48 }} preserveAspectRatio="none">
          <path d="M0,30 C300,60 900,0 1200,30 L1200,60 L0,60 Z" fill="#f0fdfa"/>
        </svg>
      </header>

      {/* ── Tabs ── */}
      <nav style={s.nav}>
        <div style={s.tabList}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{
              ...s.tabBtn, ...(active === t.id ? s.tabActive : {})
            }}>
              <span style={{ fontSize: '1.3rem' }}>{t.icon}</span>
              <span style={{ fontSize: '0.8rem' }}>{t.label}</span>
              {active === t.id && <span style={s.indicator} />}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Content ── */}
      <main style={s.main} key={active}>
        <div style={{ animation: 'fadeUp 0.4s ease both' }}>
          {content[active]}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={s.footer}>
        © 2025 Nguyễn Hữu Phúc · Zalo:{' '}
        <a href="https://zalo.me/0985692879" style={{ color: '#5eead4', fontWeight: 600 }}>
          0985.692.879
        </a>
      </footer>
    </div>
  )
}

const s: Record<string, CSSProperties> = {
  header: {
    background: 'linear-gradient(135deg, #115e59 0%, #0d9488 60%, #14b8a6 100%)',
    color: 'white', textAlign: 'center', padding: '40px 24px 0', position: 'relative',
  },
  headerInner: { maxWidth: 800, margin: '0 auto', paddingBottom: 32 },
  logo: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 8 },
  logoText: {
    fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3rem)',
    fontWeight: 900, background: 'linear-gradient(135deg,#fff,#99f6e4)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
  },
  nav: { background: 'white', boxShadow: '0 2px 20px rgba(13,148,136,0.08)', position: 'sticky', top: 0, zIndex: 100 },
  tabList: { display: 'flex', maxWidth: 900, margin: '0 auto', overflowX: 'auto', padding: '0 12px', gap: 4 },
  tabBtn: {
    position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: 2, padding: '12px 20px', border: 'none', background: 'none', cursor: 'pointer',
    color: '#5c7a75', fontFamily: "'DM Sans',sans-serif", fontWeight: 500,
    whiteSpace: 'nowrap', flex: 1, minWidth: 72, transition: 'color .2s',
  },
  tabActive: { color: '#0f766e', fontWeight: 600 },
  indicator: {
    position: 'absolute', bottom: 0, left: '15%', right: '15%', height: 3,
    background: 'linear-gradient(90deg,#14b8a6,#2dd4bf)', borderRadius: '3px 3px 0 0',
  },
  main: { maxWidth: 960, margin: '0 auto', padding: '32px 16px 48px', width: '100%' },
  footer: { background: '#134e4a', color: '#5eead4', textAlign: 'center', padding: '20px', fontSize: '0.85rem' },
}
