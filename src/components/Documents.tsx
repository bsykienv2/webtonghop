import { useState, CSSProperties } from 'react'

// ↓↓↓ CHỈNH SỬA TẠI ĐÂY ↓↓↓
const DOCS = [
  { id:1, icon:'📘', title:'Tài Liệu PDF 1', desc:'Tài liệu học tập và nghiên cứu chất lượng cao.', url:'https://drive.google.com/file/d/THAY_ID_1/view', cat:'Học tập' },
  { id:2, icon:'📗', title:'Tài Liệu PDF 2', desc:'Bộ tài liệu hữu ích dành cho người học.', url:'https://drive.google.com/file/d/THAY_ID_2/view', cat:'Nghiên cứu' },
  { id:3, icon:'📙', title:'Tài Liệu PDF 3', desc:'Nội dung chuyên sâu, được tổng hợp kỹ lưỡng.', url:'https://drive.google.com/file/d/THAY_ID_3/view', cat:'Chuyên ngành' },
  { id:4, icon:'📕', title:'Tài Liệu PDF 4', desc:'Tài liệu chia sẻ miễn phí từ tác giả.', url:'https://drive.google.com/file/d/THAY_ID_4/view', cat:'Miễn phí' },
]

const toEmbed = (url: string) => {
  const id = url.match(/\/d\/([a-zA-Z0-9_-]+)/)?.[1]
  return id ? `https://drive.google.com/file/d/${id}/preview` : url
}

export default function Documents() {
  const [previewing, setPreviewing] = useState<number | null>(null)

  return (
    <div>
      <h1 style={s.title}>📄 Tài Liệu PDF</h1>
      <p style={s.sub}>Tổng hợp tài liệu PDF chất lượng chia sẻ qua Google Drive. Nhấn "Xem" để đọc ngay.</p>

      <div style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:20 }}>
        {DOCS.map(doc => (
          <div key={doc.id} style={s.card}>
            <div style={{ display:'flex', gap:18, alignItems:'flex-start', padding:22 }}>
              <div style={s.iconBox}>{doc.icon}</div>
              <div style={{ flex:1, display:'flex', flexDirection:'column', gap:6 }}>
                <span style={s.badge}>{doc.cat}</span>
                <h3 style={s.cardTitle}>{doc.title}</h3>
                <p style={s.desc}>{doc.desc}</p>
                <div style={{ display:'flex', gap:8, marginTop:4, flexWrap:'wrap' }}>
                  <button style={{ ...s.previewBtn, ...(previewing===doc.id ? s.previewActive : {}) }}
                    onClick={() => setPreviewing(previewing===doc.id ? null : doc.id)}>
                    {previewing===doc.id ? '✕ Đóng' : '👁 Xem PDF'}
                  </button>
                  <a href={doc.url} target="_blank" rel="noreferrer" style={s.driveBtn}>↗ Mở Drive</a>
                </div>
              </div>
            </div>
            {previewing===doc.id && (
              <div style={{ borderTop:'1px solid #ccfbf1', height:520 }}>
                <iframe src={toEmbed(doc.url)} title={doc.title}
                  style={{ width:'100%', height:'100%', border:'none', display:'block' }} allowFullScreen />
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={s.tip}>
        💡 Lấy link Drive: mở file PDF → <strong>Chia sẻ</strong> → <strong>"Bất kỳ ai có đường liên kết"</strong> → Sao chép → dán vào trường <code style={s.code}>url</code> trong <code style={s.code}>Documents.tsx</code>.
      </div>
    </div>
  )
}

const s: Record<string, CSSProperties> = {
  title: { fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,4vw,2.2rem)', color:'#115e59', marginBottom:8 },
  sub:   { color:'#5c7a75', fontSize:'0.95rem', marginBottom:28, lineHeight:1.6 },
  card:  { background:'white', borderRadius:16, border:'1px solid #ccfbf1', boxShadow:'0 4px 24px rgba(13,148,136,0.1)', overflow:'hidden' },
  iconBox: { fontSize:'2.2rem', width:54, height:54, display:'flex', alignItems:'center', justifyContent:'center', background:'#f0fdfa', borderRadius:12, flexShrink:0 },
  badge:   { background:'#ccfbf1', color:'#0f766e', padding:'3px 12px', borderRadius:20, fontSize:'0.78rem', fontWeight:600, alignSelf:'flex-start' },
  cardTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', color:'#115e59' },
  desc:  { fontSize:'0.87rem', color:'#5c7a75', lineHeight:1.5 },
  previewBtn: { background:'#ccfbf1', color:'#0f766e', border:'1.5px solid #99f6e4', padding:'8px 16px', borderRadius:8, fontSize:'0.83rem', fontWeight:600, cursor:'pointer', fontFamily:"'DM Sans',sans-serif" },
  previewActive: { background:'#0f766e', color:'white', borderColor:'#0f766e' },
  driveBtn: { background:'#0d9488', color:'white', padding:'8px 16px', borderRadius:8, fontSize:'0.83rem', fontWeight:600, textDecoration:'none', display:'inline-flex', alignItems:'center' },
  tip:  { background:'#f0fdfa', border:'1px solid #99f6e4', borderRadius:10, padding:'14px 18px', fontSize:'0.87rem', color:'#0f766e', lineHeight:1.7 },
  code: { background:'#ccfbf1', padding:'1px 6px', borderRadius:4, fontSize:'0.82rem' },
}
