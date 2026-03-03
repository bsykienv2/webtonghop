import { CSSProperties } from 'react'

export default function Author() {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:20 }}>

      {/* Hero */}
      <div style={s.hero}>
        <div style={{ position:'relative', flexShrink:0 }}>
          <div style={s.avatar}>NHP</div>
          <div style={s.onlineDot} />
        </div>
        <div>
          <span style={s.badge}>Tác Giả</span>
          <h1 style={s.name}>Nguyễn Hữu Phúc</h1>
          <p style={{ color:'#99f6e4', fontSize:'0.95rem' }}>Chia sẻ kiến thức · Lan toả giá trị</p>
        </div>
      </div>

      {/* Bio */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>👋 Xin chào!</h2>
        <p style={{ lineHeight:1.8, color:'#1c3a36', fontSize:'0.97rem' }}>
          Mình là <strong style={{ color:'#0d9488' }}>Nguyễn Hữu Phúc</strong> — người yêu thích học hỏi,
          nghiên cứu và chia sẻ tài nguyên hữu ích đến cộng đồng. Blog này tổng hợp
          tài liệu, video và công cụ đáng giá mình đã chọn lọc qua nhiều năm.
        </p>
        <p style={{ lineHeight:1.8, color:'#1c3a36', fontSize:'0.97rem', marginTop:12 }}>
          Mình tin rằng kiến thức chia sẻ là kiến thức nhân đôi. Cùng học tập và phát triển mỗi ngày! 🚀
        </p>
      </div>

      {/* Info Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:14 }}>
        {[
          { icon:'📍', label:'Địa điểm',  value:'Việt Nam' },
          { icon:'💬', label:'Zalo',       value:'0985.692.879', link:'https://zalo.me/0985692879' },
          { icon:'📚', label:'Sở thích',  value:'Đọc sách, nghiên cứu' },
          { icon:'🎯', label:'Mục tiêu',  value:'Chia sẻ kiến thức' },
        ].map(i => (
          <div key={i.label} style={s.infoCard}>
            <span style={{ fontSize:'1.8rem' }}>{i.icon}</span>
            <div>
              <div style={{ fontSize:'0.75rem', color:'#5c7a75', fontWeight:500, marginBottom:2 }}>{i.label}</div>
              {i.link
                ? <a href={i.link} target="_blank" rel="noreferrer" style={{ color:'#0d9488', fontWeight:600, textDecoration:'none' }}>{i.value}</a>
                : <div style={{ fontSize:'0.95rem', fontWeight:600 }}>{i.value}</div>
              }
            </div>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div style={s.card}>
        <h2 style={s.cardTitle}>🌟 Lĩnh vực quan tâm</h2>
        <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
          {['Giáo dục','Công nghệ','Kỹ năng mềm','Lập trình','Tự học','Phát triển bản thân'].map(t => (
            <span key={t} style={s.tag}>{t}</span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={s.cta}>
        <p style={{ color:'#ccfbf1', marginBottom:14 }}>Muốn liên hệ hoặc hợp tác?</p>
        <a href="https://zalo.me/0985692879" target="_blank" rel="noreferrer" style={s.ctaBtn}>
          💬 Nhắn Zalo ngay
        </a>
      </div>
    </div>
  )
}

const s: Record<string, CSSProperties> = {
  hero: {
    background: 'linear-gradient(135deg,#115e59,#0d9488)',
    borderRadius: 16, padding: '36px 32px', display: 'flex',
    alignItems: 'center', gap: 28, color: 'white', flexWrap: 'wrap',
  },
  avatar: {
    width: 96, height: 96, borderRadius: '50%',
    background: 'linear-gradient(135deg,#2dd4bf,#5eead4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'Playfair Display',serif", fontSize: '2rem', fontWeight: 900,
    color: '#134e4a', animation: 'pulse-ring 2.5s ease-in-out infinite',
    border: '3px solid rgba(255,255,255,0.3)',
  },
  onlineDot: {
    position: 'absolute', bottom: 4, right: 4, width: 18, height: 18,
    background: '#22c55e', borderRadius: '50%', border: '3px solid #115e59',
  },
  name: { fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.8rem,5vw,2.5rem)', fontWeight:900, margin:'6px 0 4px' },
  badge: { background:'rgba(255,255,255,0.15)', color:'white', padding:'3px 12px', borderRadius:20, fontSize:'0.78rem', fontWeight:600 },
  card: { background:'white', borderRadius:16, padding:24, border:'1px solid #ccfbf1', boxShadow:'0 4px 24px rgba(13,148,136,0.1)' },
  cardTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', color:'#115e59', marginBottom:12 },
  infoCard: {
    background:'white', borderRadius:12, padding:18, display:'flex', alignItems:'center',
    gap:14, border:'1px solid #ccfbf1', boxShadow:'0 4px 16px rgba(13,148,136,0.08)',
  },
  tag: { background:'#f0fdfa', border:'1.5px solid #99f6e4', color:'#0f766e', padding:'5px 14px', borderRadius:20, fontSize:'0.83rem', fontWeight:500 },
  cta: { background:'linear-gradient(135deg,#0f766e,#14b8a6)', borderRadius:16, padding:'28px 32px', textAlign:'center' },
  ctaBtn: {
    display:'inline-block', background:'white', color:'#0f766e', fontWeight:700,
    padding:'12px 28px', borderRadius:50, textDecoration:'none', fontSize:'0.95rem',
    boxShadow:'0 4px 16px rgba(0,0,0,0.15)',
  },
}
