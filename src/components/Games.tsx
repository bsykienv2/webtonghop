import { useState, CSSProperties } from 'react'

// ── QUIZ DATA ──────────────────────────────
const QUIZ = [
  { q:'Thủ đô của Việt Nam là?',                          opts:['TP. Hồ Chí Minh','Đà Nẵng','Hà Nội','Huế'],           ans:2 },
  { q:'Sông dài nhất Việt Nam là?',                       opts:['Sông Hồng','Sông Mekong','Sông Cửu Long','Sông Đà'],   ans:2 },
  { q:'Việt Nam có bao nhiêu tỉnh/thành (2024)?',         opts:['58','63','64','60'],                                    ans:1 },
  { q:'Vịnh Hạ Long thuộc tỉnh nào?',                    opts:['Hải Phòng','Quảng Ninh','Ninh Bình','Thanh Hoá'],       ans:1 },
  { q:'Ngày Quốc khánh Việt Nam là ngày nào?',            opts:['30/04','01/05','02/09','19/05'],                        ans:2 },
]

// ── MEMORY DATA ───────────────────────────
const EMOJIS = ['🐶','🐱','🦊','🐼','🦁','🐸','🦋','🌸']
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

type Card = { id: number; emoji: string; flipped: boolean; matched: boolean }
const makeCards = (): Card[] =>
  shuffle([...EMOJIS, ...EMOJIS]).map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))

// ── WHEEL DATA ────────────────────────────
const PRIZES = ['🌟 Ngày tuyệt vời!','📚 Học thêm 1 điều!','☕ Nghỉ giải lao!','💪 Bạn làm được!','🎵 Thư giãn với nhạc!','🚀 Hôm nay xuất sắc!','🍀 May mắn đến rồi!','😊 Hãy mỉm cười!']
const COLORS  = ['#0d9488','#14b8a6','#0f766e','#2dd4bf','#115e59','#5eead4','#134e4a','#99f6e4']

// ──────────────────────────────────────────
export default function Games() {
  const [game, setGame] = useState<'menu'|'quiz'|'memory'|'wheel'>('menu')
  return (
    <div>
      <h1 style={s.title}>🎮 Trò Chơi & Trắc Nghiệm</h1>
      <p style={s.sub}>Học vui – Chơi thú vị! Chọn một trò chơi để bắt đầu.</p>
      {game === 'menu'   && <Menu   onSelect={setGame} />}
      {game === 'quiz'   && <Quiz   onBack={() => setGame('menu')} />}
      {game === 'memory' && <Memory onBack={() => setGame('menu')} />}
      {game === 'wheel'  && <Wheel  onBack={() => setGame('menu')} />}
    </div>
  )
}

// ── Menu ──────────────────────────────────
function Menu({ onSelect }: { onSelect: (g: 'quiz'|'memory'|'wheel') => void }) {
  const items = [
    { id:'quiz'  as const, icon:'🧠', title:'Trắc Nghiệm',      desc:'Kiểm tra kiến thức Việt Nam với 5 câu hỏi.' },
    { id:'memory'as const, icon:'🃏', title:'Lật Bài Nhớ',       desc:'Tìm các cặp biểu tượng giống nhau.' },
    { id:'wheel' as const, icon:'🎡', title:'Vòng Quay May Mắn', desc:'Quay vòng để nhận lời chúc ngẫu nhiên!' },
  ]
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))', gap:18 }}>
      {items.map(it => (
        <button key={it.id} onClick={() => onSelect(it.id)} style={s.menuCard}>
          <span style={{ fontSize:'3rem', animation:'bounce 2s ease-in-out infinite', display:'block' }}>{it.icon}</span>
          <strong style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', color:'#115e59' }}>{it.title}</strong>
          <span style={{ fontSize:'0.85rem', color:'#5c7a75', lineHeight:1.5 }}>{it.desc}</span>
          <span style={s.playTag}>Chơi ngay →</span>
        </button>
      ))}
    </div>
  )
}

// ── Quiz ──────────────────────────────────
function Quiz({ onBack }: { onBack: () => void }) {
  const [step, setStep]       = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore]     = useState(0)
  const [done, setDone]       = useState(false)

  const choose = (idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    if (idx === QUIZ[step].ans) setScore(s => s + 1)
    setTimeout(() => {
      if (step < QUIZ.length - 1) { setStep(s => s + 1); setSelected(null) }
      else setDone(true)
    }, 900)
  }
  const reset = () => { setStep(0); setSelected(null); setScore(0); setDone(false) }

  return (
    <div>
      <button style={s.backBtn} onClick={onBack}>← Quay lại</button>
      {done ? (
        <div style={{ ...s.card, textAlign:'center', padding:40 }}>
          <div style={{ fontSize:'4rem' }}>{score>=4?'🏆':score>=2?'👍':'😅'}</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.8rem', color:'#115e59', margin:'12px 0 8px' }}>Kết quả</h2>
          <div style={{ fontSize:'3rem', fontWeight:900, color:'#0d9488', marginBottom:8 }}>{score}/{QUIZ.length}</div>
          <p style={{ color:'#5c7a75', marginBottom:16 }}>{score===5?'Xuất sắc! Bạn rất giỏi!':score>=3?'Khá tốt, cố gắng thêm!':'Ôn tập thêm nhé!'}</p>
          <button style={s.ctaBtn} onClick={reset}>Chơi lại</button>
        </div>
      ) : (
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
            <div style={{ flex:1, height:6, background:'#ccfbf1', borderRadius:3, overflow:'hidden' }}>
              <div style={{ width:`${(step/QUIZ.length)*100}%`, height:'100%', background:'linear-gradient(90deg,#14b8a6,#2dd4bf)', borderRadius:3, transition:'width .4s' }} />
            </div>
            <span style={{ fontSize:'0.8rem', color:'#5c7a75', whiteSpace:'nowrap' }}>Câu {step+1}/{QUIZ.length}</span>
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.25rem', color:'#115e59', marginBottom:20, lineHeight:1.5 }}>{QUIZ[step].q}</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {QUIZ[step].opts.map((opt, i) => {
              const isCorrect = selected!==null && i===QUIZ[step].ans
              const isWrong   = selected===i && i!==QUIZ[step].ans
              return (
                <button key={i} onClick={() => choose(i)} style={{
                  ...s.optBtn,
                  ...(isCorrect ? { background:'#dcfce7', borderColor:'#22c55e', color:'#166534' } : {}),
                  ...(isWrong   ? { background:'#fee2e2', borderColor:'#ef4444', color:'#991b1b' } : {}),
                }}>
                  <span style={{ ...s.optLetter, ...(isCorrect?{background:'#22c55e'}:isWrong?{background:'#ef4444'}:{}) }}>
                    {String.fromCharCode(65+i)}
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Memory ────────────────────────────────
function Memory({ onBack }: { onBack: () => void }) {
  const [cards, setCards]     = useState<Card[]>(makeCards)
  const [flipped, setFlipped] = useState<number[]>([])
  const [moves, setMoves]     = useState(0)
  const [checking, setChecking] = useState(false)

  const matched = cards.filter(c => c.matched).length / 2
  const done    = matched === EMOJIS.length

  const flip = (id: number) => {
    if (checking) return
    const card = cards.find(c => c.id === id)!
    if (card.flipped || card.matched) return
    const next = [...flipped, id]
    setCards(cs => cs.map(c => c.id===id ? {...c, flipped:true} : c))
    if (next.length === 2) {
      setMoves(m => m+1); setChecking(true)
      const [a,b] = next.map(fid => cards.find(c => c.id===fid)!)
      setTimeout(() => {
        if (a.emoji===b.emoji) setCards(cs => cs.map(c => next.includes(c.id) ? {...c,matched:true} : c))
        else setCards(cs => cs.map(c => next.includes(c.id) ? {...c,flipped:false} : c))
        setFlipped([]); setChecking(false)
      }, 700)
    } else setFlipped(next)
  }
  const reset = () => { setCards(makeCards()); setFlipped([]); setMoves(0); setChecking(false) }

  return (
    <div>
      <button style={s.backBtn} onClick={onBack}>← Quay lại</button>
      <div style={{ ...s.card, display:'flex', alignItems:'center', gap:20, flexWrap:'wrap', padding:'14px 20px', marginBottom:14 }}>
        <span>🃏 Đã ghép: <strong>{matched}/{EMOJIS.length}</strong></span>
        <span>🔢 Lượt lật: <strong>{moves}</strong></span>
        <button style={{ ...s.smallBtn, marginLeft:'auto' }} onClick={reset}>Chơi lại</button>
      </div>
      {done && <div style={{ background:'linear-gradient(135deg,#0d9488,#14b8a6)', color:'white', textAlign:'center', padding:14, borderRadius:12, fontWeight:600, marginBottom:14 }}>🎉 Bạn đã thắng với {moves} lượt!</div>}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        {cards.map(card => (
          <button key={card.id} onClick={() => flip(card.id)} style={{
            ...s.memCard,
            ...(card.flipped||card.matched ? s.memFront : {}),
            ...(card.matched ? { background:'#dcfce7', borderColor:'#22c55e' } : {}),
          }}>
            {card.flipped||card.matched ? card.emoji : <span style={{ fontSize:'1.4rem', color:'#5eead4', fontWeight:900 }}>?</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Wheel ─────────────────────────────────
function Wheel({ onBack }: { onBack: () => void }) {
  const [spinning, setSpinning] = useState(false)
  const [result, setResult]     = useState<string|null>(null)
  const [rotation, setRotation] = useState(0)

  const spin = () => {
    if (spinning) return
    setSpinning(true); setResult(null)
    const idx = Math.floor(Math.random() * PRIZES.length)
    const deg = rotation + 1440 + idx * (360 / PRIZES.length)
    setRotation(deg)
    setTimeout(() => { setSpinning(false); setResult(PRIZES[idx]) }, 3000)
  }

  const slice = 360 / PRIZES.length
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:20 }}>
      <button style={s.backBtn} onClick={onBack}>← Quay lại</button>
      <div style={{ position:'relative' }}>
        <div style={{ transform:`rotate(${rotation}deg)`, transition: spinning ? 'transform 3s cubic-bezier(0.17,0.67,0.12,0.99)' : 'none' }}>
          <svg viewBox="0 0 200 200" width="280" height="280">
            {PRIZES.map((prize, i) => {
              const a1 = (i*slice-90)*Math.PI/180, a2 = ((i+1)*slice-90)*Math.PI/180
              const x1=100+95*Math.cos(a1), y1=100+95*Math.sin(a1)
              const x2=100+95*Math.cos(a2), y2=100+95*Math.sin(a2)
              const mx=100+65*Math.cos((a1+a2)/2), my=100+65*Math.sin((a1+a2)/2)
              return (
                <g key={i}>
                  <path d={`M100,100 L${x1},${y1} A95,95 0 0,1 ${x2},${y2} Z`} fill={COLORS[i%COLORS.length]} stroke="white" strokeWidth="1"/>
                  <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="white" fontWeight="bold">{prize.split(' ')[0]}</text>
                </g>
              )
            })}
            <circle cx="100" cy="100" r="12" fill="white"/>
          </svg>
        </div>
        <div style={{ position:'absolute', top:-14, left:'50%', transform:'translateX(-50%)', fontSize:'1.8rem', color:'#f59e0b' }}>▼</div>
      </div>
      <button onClick={spin} disabled={spinning} style={{ ...s.ctaBtn, opacity: spinning ? 0.7 : 1, cursor: spinning ? 'not-allowed' : 'pointer' }}>
        {spinning ? '🌀 Đang quay...' : '🎡 Quay ngay!'}
      </button>
      {result && (
        <div style={{ ...s.card, textAlign:'center', padding:'28px 32px', width:'100%', maxWidth:340 }}>
          <div style={{ fontSize:'2.5rem', marginBottom:8 }}>🎉</div>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:'#115e59', marginBottom:8 }}>Kết quả của bạn:</h3>
          <p style={{ fontSize:'1.15rem', fontWeight:600, color:'#0d9488' }}>{result}</p>
        </div>
      )}
    </div>
  )
}

// ── Shared styles ─────────────────────────
const s: Record<string, CSSProperties> = {
  title:   { fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,4vw,2.2rem)', color:'#115e59', marginBottom:8 },
  sub:     { color:'#5c7a75', fontSize:'0.95rem', marginBottom:28, lineHeight:1.6 },
  card:    { background:'white', borderRadius:16, padding:28, border:'1px solid #ccfbf1', boxShadow:'0 4px 24px rgba(13,148,136,0.1)', marginBottom:0 },
  menuCard:{ display:'flex', flexDirection:'column', alignItems:'center', gap:9, padding:'28px 20px', borderRadius:16, border:'1px solid #ccfbf1', background:'white', boxShadow:'0 4px 24px rgba(13,148,136,0.1)', cursor:'pointer', fontFamily:"'DM Sans',sans-serif', transition:'transform .2s" },
  playTag: { background:'#0d9488', color:'white', padding:'6px 16px', borderRadius:20, fontSize:'0.82rem', fontWeight:600, marginTop:6 },
  backBtn: { background:'none', border:'1.5px solid #99f6e4', color:'#0f766e', padding:'8px 18px', borderRadius:8, cursor:'pointer', fontFamily:"'DM Sans',sans-serif", fontSize:'0.88rem', fontWeight:600, marginBottom:18 },
  optBtn:  { display:'flex', alignItems:'center', gap:12, background:'#f0fdfa', border:'1.5px solid #99f6e4', borderRadius:10, padding:'12px 16px', cursor:'pointer', fontFamily:"'DM Sans',sans-serif", fontSize:'0.95rem', color:'#1c3a36', textAlign:'left' },
  optLetter:{ width:28, height:28, background:'#0d9488', color:'white', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.78rem', fontWeight:700, flexShrink:0 },
  memCard: { aspectRatio:'1', borderRadius:10, border:'2px solid #99f6e4', background:'linear-gradient(135deg,#0f766e,#14b8a6)', cursor:'pointer', fontSize:'1.8rem', display:'flex', alignItems:'center', justifyContent:'center' },
  memFront:{ background:'white' },
  smallBtn:{ background:'#ccfbf1', color:'#0f766e', border:'none', padding:'6px 14px', borderRadius:8, cursor:'pointer', fontFamily:"'DM Sans',sans-serif", fontSize:'0.83rem', fontWeight:600 },
  ctaBtn:  { background:'linear-gradient(135deg,#0d9488,#14b8a6)', color:'white', border:'none', padding:'13px 32px', borderRadius:50, fontSize:'1rem', fontWeight:700, cursor:'pointer', fontFamily:"'DM Sans',sans-serif", boxShadow:'0 4px 20px rgba(13,148,136,0.35)' },
}
