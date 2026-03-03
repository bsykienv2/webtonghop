import { CSSProperties } from 'react'

// ↓↓↓ CHỈNH SỬA TẠI ĐÂY ↓↓↓
const SITES = [
  { id:1, icon:'🌍', title:'Trang Web 1', desc:'Nội dung giáo dục, học tập chất lượng cao.', url:'https://example.com', cat:'Giáo dục' },
  { id:2, icon:'📰', title:'Trang Web 2', desc:'Nguồn tin tức và kiến thức cập nhật hàng ngày.', url:'https://example.com', cat:'Tin tức' },
  { id:3, icon:'🛠️', title:'Trang Web 3', desc:'Công cụ hỗ trợ học tập và làm việc hiệu quả.', url:'https://example.com', cat:'Công cụ' },
  { id:4, icon:'📖', title:'Trang Web 4', desc:'Tài nguyên miễn phí dành cho người học.', url:'https://example.com', cat:'Tài nguyên' },
]

export default function Websites() {
  return (
    <div>
      <h1 style={s.title}>🌐 Trang Web Hữu Ích</h1>
      <p style={s.sub}>Tổng hợp các trang web được chọn lọc kỹ càng — nhấn để mở ngay.</p>

      <div style={s.grid}>
        {SITES.map(site => (
          <a key={site.id} href={site.url} target="_blank" rel="noreferrer" style={s.card}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 36px rgba(13,148,136,0.2)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(13,148,136,0.1)' }}
          >
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={s.iconBox}>{site.icon}</div>
              <span style={s.badge}>{site.cat}</span>
            </div>
            <h3 style={s.cardTitle}>{site.title}</h3>
            <p style={s.desc}>{site.desc}</p>
            <span style={s.btn}>Truy cập →</span>
          </a>
        ))}
      </div>

      <div style={s.tip}>💡 Nhấn vào bất kỳ thẻ nào để mở trang web trong tab mới.</div>
    </div>
  )
}

const s: Record<string, CSSProperties> = {
  title: { fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,4vw,2.2rem)', color:'#115e59', marginBottom:8 },
  sub:   { color:'#5c7a75', fontSize:'0.95rem', marginBottom:28, lineHeight:1.6 },
  grid:  { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:18, marginBottom:20 },
  card:  {
    display:'flex', flexDirection:'column', gap:10, padding:24, borderRadius:16,
    background:'white', border:'1px solid #ccfbf1', boxShadow:'0 4px 24px rgba(13,148,136,0.1)',
    textDecoration:'none', color:'inherit', transition:'transform .2s, box-shadow .2s',
  },
  iconBox: { fontSize:'2rem', width:52, height:52, display:'flex', alignItems:'center', justifyContent:'center', background:'#f0fdfa', borderRadius:12 },
  badge:   { background:'#ccfbf1', color:'#0f766e', padding:'3px 12px', borderRadius:20, fontSize:'0.78rem', fontWeight:600 },
  cardTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', color:'#115e59' },
  desc:  { fontSize:'0.87rem', color:'#5c7a75', lineHeight:1.6, flex:1 },
  btn:   { marginTop:'auto', alignSelf:'flex-start', background:'#0d9488', color:'white', padding:'8px 16px', borderRadius:8, fontSize:'0.83rem', fontWeight:600 },
  tip:   { background:'#f0fdfa', border:'1px solid #99f6e4', borderRadius:10, padding:'13px 18px', fontSize:'0.87rem', color:'#0f766e' },
}
