import { useState, CSSProperties } from 'react'

// ↓↓↓ CHỈNH SỬA TẠI ĐÂY ↓↓↓
const VIDEOS = [
  { id:1, title:'Video Học Tập 1',  desc:'Nội dung kiến thức hữu ích, dễ hiểu, áp dụng thực tế.', url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ', cat:'Giáo dục' },
  { id:2, title:'Video Kỹ Năng 2',  desc:'Chia sẻ kỹ năng mềm và phát triển bản thân.', url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ', cat:'Kỹ năng' },
  { id:3, title:'Video Công Nghệ 3',desc:'Khám phá xu hướng công nghệ mới nhất.', url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ', cat:'Công nghệ' },
  { id:4, title:'Video Chia Sẻ 4',  desc:'Câu chuyện và bài học truyền cảm hứng.', url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ', cat:'Cảm hứng' },
]

const getYtId = (url: string) => url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)?.[1] ?? null

export default function Videos() {
  const [playing, setPlaying] = useState<number | null>(null)

  return (
    <div>
      <h1 style={s.title}>🎬 Video YouTube</h1>
      <p style={s.sub}>Tuyển tập video chất lượng được chọn lọc. Click vào thumbnail để xem ngay.</p>

      <div style={s.grid}>
        {VIDEOS.map(vid => {
          const ytId = getYtId(vid.url)
          const isPlaying = playing === vid.id
          return (
            <div key={vid.id} style={s.card}>
              {/* Thumbnail */}
              <div style={s.thumb} onClick={() => setPlaying(isPlaying ? null : vid.id)}>
                {isPlaying && ytId ? (
                  <iframe src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
                    title={vid.title} style={{ width:'100%', height:'100%', border:'none' }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen />
                ) : ytId ? (
                  <div style={{ position:'relative', width:'100%', height:'100%' }}>
                    <img src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                      alt={vid.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                    <div style={s.playOverlay}>
                      <div style={s.playCircle}>▶</div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', color:'#5eead4', gap:8 }}>
                    <span style={{ fontSize:'2.5rem' }}>🎬</span><span>Chưa có video</span>
                  </div>
                )}
              </div>
              {/* Info */}
              <div style={{ padding:'14px 18px 18px', display:'flex', flexDirection:'column', gap:7 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={s.badge}>{vid.cat}</span>
                  <a href={vid.url} target="_blank" rel="noreferrer" style={{ fontSize:'0.78rem', fontWeight:600, color:'#0d9488', textDecoration:'none' }}>↗ YouTube</a>
                </div>
                <h3 style={s.cardTitle}>{vid.title}</h3>
                <p style={s.desc}>{vid.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const s: Record<string, CSSProperties> = {
  title: { fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,4vw,2.2rem)', color:'#115e59', marginBottom:8 },
  sub:   { color:'#5c7a75', fontSize:'0.95rem', marginBottom:28, lineHeight:1.6 },
  grid:  { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:18 },
  card:  { borderRadius:16, background:'white', border:'1px solid #ccfbf1', boxShadow:'0 4px 24px rgba(13,148,136,0.1)', overflow:'hidden' },
  thumb: { width:'100%', aspectRatio:'16/9', background:'#134e4a', cursor:'pointer', overflow:'hidden' },
  playOverlay: { position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.25)' },
  playCircle:  { width:54, height:54, background:'rgba(255,255,255,0.9)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', color:'#0f766e', paddingLeft:4 },
  badge:     { background:'#ccfbf1', color:'#0f766e', padding:'3px 12px', borderRadius:20, fontSize:'0.78rem', fontWeight:600 },
  cardTitle: { fontFamily:"'Playfair Display',serif", fontSize:'1.05rem', color:'#115e59' },
  desc:      { fontSize:'0.86rem', color:'#5c7a75', lineHeight:1.6 },
}
