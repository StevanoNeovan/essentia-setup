import { useState } from 'react'
import Button from '../components/ui/Button'
import ProductCard from '../components/ui/ProductCard'
import { useCart } from '../hooks/useCart'
import productsData from '../data/products.json'

// ─── Quiz Data ────────────────────────────────────────────────────
// Each option can have an image (visual picker) or just a label (text fallback)
const QUESTIONS = [
  {
    id: 1,
    text: 'Pick your aesthetic',
    type: 'image' as const,
    options: [
      { label: 'Floral & Romantic',  value: 'floral',   image: '/assets/images/quiz/aesthetic-floral.jpg' },
      { label: 'Opulent & Grand',    value: 'oriental', image: '/assets/images/quiz/aesthetic-oriental.jpg' },
      { label: 'Clean & Minimal',    value: 'fresh',    image: '/assets/images/quiz/aesthetic-fresh.jpg' },
      { label: 'Wild & Rugged',      value: 'woody',    image: '/assets/images/quiz/aesthetic-woody.jpg' },
    ],
  },
  {
    id: 2,
    text: 'What mood do you want your fragrance to evoke?',
    type: 'text' as const,
    options: [
      { label: 'Calm & Serene',      value: 'aquatic',  image: '' },
      { label: 'Bold & Mysterious',  value: 'oriental', image: '' },
      { label: 'Fresh & Energetic',  value: 'fresh',    image: '' },
      { label: 'Romantic & Soft',    value: 'floral',   image: '' },
    ],
  },
  {
    id: 3,
    text: 'When do you mostly wear your fragrance?',
    type: 'text' as const,
    options: [
      { label: 'Morning commute',    value: 'fresh',    image: '' },
      { label: 'Evening events',     value: 'oriental', image: '' },
      { label: 'All day, every day', value: 'floral',   image: '' },
      { label: 'Weekend adventures', value: 'aquatic',  image: '' },
    ],
  },
  {
    id: 4,
    text: 'Which nature element resonates with you most?',
    type: 'image' as const,
    options: [
      { label: 'Ocean & Water',  value: 'aquatic',  image: '/assets/images/quiz/nature-ocean.jpg' },
      { label: 'Forest & Earth', value: 'woody',    image: '/assets/images/quiz/nature-forest.jpg' },
      { label: 'Garden & Bloom', value: 'floral',   image: '/assets/images/quiz/nature-garden.jpg' },
      { label: 'Desert & Spice', value: 'oriental', image: '/assets/images/quiz/nature-desert.jpg' },
    ],
  },
]

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = 'Inter, sans-serif'

// ─── Shared BG style ──────────────────────────────────────────────
const bgStyle: React.CSSProperties = {
  background: '#060d0b',
  backgroundImage: `
    url('/assets/images/leaves-back.png'),
    url('/assets/images/leaves-front.png')
  `,
  backgroundRepeat: 'no-repeat, no-repeat',
  backgroundPosition: 'left center, right center',
  backgroundSize: '35% auto, 35% auto',
  minHeight: '100vh',
}

// ─── Main Component ───────────────────────────────────────────────
export default function QuizPage() {
  const { addItem, openCart } = useCart()
  const [screen, setScreen]   = useState<'welcome' | 'quiz' | 'result'>('welcome')
  const [step, setStep]       = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)

  const progress = ((step) / QUESTIONS.length) * 100

  const handleOption = (value: string) => {
    setSelected(value)
  }

  const handleNext = () => {
    if (!selected) return
    const next = [...answers, selected]
    setAnswers(next)
    setSelected(null)
    if (step < QUESTIONS.length - 1) {
      setStep(s => s + 1)
    } else {
      setScreen('result')
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setAnswers(a => a.slice(0, -1))
      setSelected(null)
      setStep(s => s - 1)
    } else {
      setScreen('welcome')
    }
  }

  const handleReset = () => {
    setStep(0)
    setAnswers([])
    setSelected(null)
    setScreen('welcome')
  }

  const getResults = () => {
    const freq: Record<string, number> = {}
    answers.forEach(a => { freq[a] = (freq[a] || 0) + 1 })
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'floral'
    const matched = productsData.filter(p => p.category.toLowerCase() === top)
    return matched.length >= 3 ? matched.slice(0, 3) : productsData.slice(0, 3)
  }

  // ── WELCOME SCREEN ─────────────────────────────────────────────
  if (screen === 'welcome') {
    return (
      <main id="quiz-welcome" style={{ ...bgStyle, paddingTop: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          minHeight: '100vh', textAlign: 'center', padding: '0 24px',
        }}>
          {/* Brand wordmark */}
          <div style={{
            fontFamily: "'Qaligo', 'Plus Jakarta Sans', serif",
            fontSize: 36, fontWeight: 400, color: '#ffffff',
            letterSpacing: '0.04em', marginBottom: 120,
          }}>
            essentia
          </div>

          {/* Tagline */}
          <p style={{
            fontFamily: FONT_BODY,
            fontSize: 'clamp(18px, 2vw, 24px)',
            fontWeight: 400,
            color: '#ffffff',
            lineHeight: 1.5,
            maxWidth: 520,
            marginBottom: 48,
          }}>
            Discover the fragrance that matches your personality in just 1 minute.
          </p>

          {/* CTA */}
          <button
            onClick={() => setScreen('quiz')}
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 16, fontWeight: 500,
              color: '#ffffff',
              background: 'transparent',
              border: '1.5px solid rgba(255,255,255,0.6)',
              borderRadius: 9999,
              padding: '14px 40px',
              cursor: 'pointer',
              letterSpacing: '0.02em',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.borderColor = '#ffffff'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'
            }}
          >
            Start The Quiz
          </button>
        </div>
      </main>
    )
  }

  // ── RESULT SCREEN ──────────────────────────────────────────────
  if (screen === 'result') {
    const results = getResults()
    return (
      <main id="quiz-result" style={{ ...bgStyle, paddingTop: 120, paddingBottom: 80 }}>
        <div className="container">
          <h2 style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 700,
            color: '#ffffff', textAlign: 'center', marginBottom: 12,
          }}>
            Your Perfect Match
          </h2>
          <p style={{
            fontFamily: FONT_BODY, fontSize: 16,
            color: '#a4a4a4', textAlign: 'center', marginBottom: 48,
          }}>
            Based on your answers, we recommend these fragrances for you.
          </p>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginBottom: 48,
          }}>
            {results.map(p => (
              <ProductCard
                key={p.id} {...p} className="product-card"
                onAddToCart={() => { addItem(p); openCart() }}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Button variant="ghost" onClick={handleReset}>← Retake Quiz</Button>
          </div>
        </div>
      </main>
    )
  }

  // ── QUIZ SCREEN ────────────────────────────────────────────────
  const question = QUESTIONS[step]
  const isImage  = question.type === 'image'

  return (
    <main id="quiz" style={{ ...bgStyle, paddingTop: 100, paddingBottom: 80 }}>
      <div style={{ maxWidth: isImage ? 900 : 680, margin: '0 auto', padding: '0 24px' }}>

        {/* Progress bar */}
        <div style={{ marginBottom: 52 }}>
          <div style={{
            height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 9999,
            overflow: 'hidden', marginBottom: 12,
          }}>
            <div style={{
              height: '100%', background: '#3d9481',
              width: `${progress}%`,
              transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1)',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: FONT_BODY, fontSize: 13, color: '#777777' }}>
              Question {step + 1} of {QUESTIONS.length}
            </span>
            <span style={{ fontFamily: FONT_BODY, fontSize: 13, color: '#3d9481' }}>
              {Math.round(((step + 1) / QUESTIONS.length) * 100)}% complete
            </span>
          </div>
        </div>

        {/* Question text */}
        <h2 style={{
          fontFamily: FONT_DISPLAY,
          fontSize: isImage ? 'clamp(20px, 2.5vw, 28px)' : 'clamp(22px, 3vw, 32px)',
          fontWeight: 700,
          color: '#ffffff',
          lineHeight: 1.2,
          marginBottom: isImage ? 32 : 36,
          textAlign: isImage ? 'center' : 'left',
        }}>
          {question.text}
        </h2>

        {/* ── IMAGE OPTIONS ── */}
        {isImage ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            marginBottom: 40,
          }}>
            {question.options.map(opt => (
              <ImageOption
                key={opt.value}
                label={opt.label}
                value={opt.value}
                image={opt.image}
                selected={selected === opt.value}
                onSelect={handleOption}
              />
            ))}
          </div>
        ) : (
          /* ── TEXT OPTIONS ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
            {question.options.map(opt => (
              <TextOption
                key={opt.value}
                label={opt.label}
                value={opt.value}
                selected={selected === opt.value}
                onSelect={handleOption}
              />
            ))}
          </div>
        )}

        {/* Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 8,
        }}>
          <button
            onClick={handleBack}
            style={{
              fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 500,
              color: selected ? '#777777' : '#555555',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 0, transition: 'color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ffffff' }}
            onMouseLeave={e => { e.currentTarget.style.color = '#777777' }}
          >
            ← Back
          </button>

          <button
            onClick={handleNext}
            disabled={!selected}
            style={{
              fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 600,
              color: selected ? '#ffffff' : '#444444',
              background: selected ? '#227a69' : 'rgba(255,255,255,0.04)',
              border: `1.5px solid ${selected ? '#227a69' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 9999,
              padding: '12px 36px',
              cursor: selected ? 'pointer' : 'not-allowed',
              transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
            }}
            onMouseEnter={e => {
              if (selected) e.currentTarget.style.background = '#3d9481'
            }}
            onMouseLeave={e => {
              if (selected) e.currentTarget.style.background = '#227a69'
            }}
          >
            {step === QUESTIONS.length - 1 ? 'See Results →' : 'Next →'}
          </button>
        </div>

      </div>
    </main>
  )
}

// ── Image Option Card ──────────────────────────────────────────────
function ImageOption({
  label, value, image, selected, onSelect,
}: {
  label: string; value: string; image: string
  selected: boolean; onSelect: (v: string) => void
}) {
  const [hovered, setHovered] = useState(false)
  const active = selected || hovered

  return (
    <button
      onClick={() => onSelect(value)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '120%',       // ~4:5 aspect ratio, tall card
        background: '#181818',
        border: `2px solid ${selected ? '#3d9481' : 'transparent'}`,
        borderRadius: 12,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color 0.2s, transform 0.25s cubic-bezier(0.16,1,0.3,1)',
        transform: active ? 'scale(1.02)' : 'scale(1)',
        padding: 0,
      }}
    >
      {/* Image */}
      <img
        src={image}
        alt={label}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', display: 'block',
          transform: active ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: selected
          ? 'rgba(61,148,129,0.35)'
          : active
            ? 'rgba(0,0,0,0.2)'
            : 'rgba(0,0,0,0.1)',
        transition: 'background 0.25s',
      }} />

      {/* Selected checkmark */}
      {selected && (
        <div style={{
          position: 'absolute', top: 10, right: 10,
          width: 22, height: 22,
          background: '#3d9481', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
            <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}

      {/* Label at bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '24px 12px 14px',
        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
      }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 13, fontWeight: 600,
          color: '#ffffff',
          letterSpacing: '0.02em',
        }}>
          {label}
        </span>
      </div>
    </button>
  )
}

// ── Text Option Button ─────────────────────────────────────────────
function TextOption({
  label, value, selected, onSelect,
}: {
  label: string; value: string
  selected: boolean; onSelect: (v: string) => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onClick={() => onSelect(value)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', padding: '18px 24px',
        background: selected
          ? 'rgba(61,148,129,0.18)'
          : hovered
            ? 'rgba(61,148,129,0.1)'
            : 'rgba(61,148,129,0.05)',
        border: `1.5px solid ${selected ? '#3d9481' : hovered ? 'rgba(61,148,129,0.5)' : 'rgba(61,148,129,0.15)'}`,
        borderRadius: 14,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 17, fontWeight: 500, color: '#ffffff',
        textAlign: 'left', cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.16,1,0.3,1)',
        transform: hovered && !selected ? 'translateX(4px)' : 'translateX(0)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <span>{label}</span>
      {selected && (
        <div style={{
          width: 20, height: 20, background: '#3d9481', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
            <path d="M1 3.5L4 6.5L10 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </button>
  )
}