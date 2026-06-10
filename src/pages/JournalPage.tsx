import { useState } from 'react'
import { Link } from 'react-router-dom'
import articlesData from '../data/articles.json'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const ALL_ARTICLES = [
  ...articlesData,
  {
    id: '5',
    slug: 'the-ritual-of-wearing-fragrance',
    title: 'The Ritual of Wearing Fragrance : Turning everyday moments into intention.',
    excerpt: 'In a world driven by speed, rituals ground us. They slow us down and bring presence to otherwise automatic actions.',
    date: 'December 15, 2025',
    author: 'Essentia Team',
    image: '/assets/images/journal/ritual.jpg',
    featured: false,
    category: 'Lifestyle',
  },
  {
    id: '6',
    slug: 'choosing-your-signature-scent',
    title: 'Choosing Your Signature Scent : A guide to finding the fragrance that is truly you.',
    excerpt: 'Your signature scent is more than a preference. It is a declaration of self — quiet, persistent, and unmistakably yours.',
    date: 'December 10, 2025',
    author: 'Essentia Team',
    image: '/assets/images/journal/signature.jpg',
    featured: false,
    category: 'Guide',
  },
]

const FEATURED      = ALL_ARTICLES[0]
const GRID_ARTICLES = ALL_ARTICLES.slice(1)
const PAGE_SIZE     = 2

function DiscoverMore({ to }: { to: string }) {
  const [h, setH] = useState(false)
  return (
    <Link
      to={to}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 16,
        fontWeight: 400,
        color: h ? '#d4bc85' : '#C6A667',
        textDecoration: 'underline',
        lineHeight: '57px',
        transition: 'color 0.2s',
        display: 'inline-block',
      }}
    >
      DISCOVER MORE
    </Link>
  )
}

export default function JournalPage() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(GRID_ARTICLES.length / PAGE_SIZE)
  const paged = GRID_ARTICLES.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <main
      id="journal"
      style={{ background: '#000000', minHeight: '100vh', paddingTop: 72 }}
    >
      <div style={{ padding: '40px 64px 0', maxWidth: 1440, margin: '0 auto' }}>

        {/* ── WHAT'S NEW ─────────────────────────────────────── */}
        <p style={{
          fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 500,
          color: '#ffffff', lineHeight: '57px', marginBottom: 0, marginTop: 0,
        }}>
          What's new
        </p>

        {/*FEATURED SECTION */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '0.9fr 1.1fr',
              gap: 64,
              alignItems: 'start',
              marginBottom: 50,
            }}
          >
            {/* LEFT CONTENT */}
            <div style={{ paddingTop: 16 }}>
              <h1
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 58,
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.1,
                  marginTop: 0,
                  marginBottom: 24,
                }}
              >
                {FEATURED.title}
              </h1>

              <p
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#ffffff',
                  textTransform: 'uppercase',
                  marginBottom: 16,
                }}
              >
                {FEATURED.date}
              </p>

              <p
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  color: '#ffffff',
                  lineHeight: '32px',
                  maxWidth: 600,
                  marginBottom: 24,
                }}
              >
                {FEATURED.excerpt}
              </p>

              <DiscoverMore to={`/journal/${FEATURED.slug}`} />
            </div>

            {/* BIG IMAGE */}
            <div
              style={{
                width: '100%',
                height: 500,
                overflow: 'hidden',
                background: '#181818',
              }}
            >
              <img
                src={FEATURED.image}
                alt={FEATURED.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        {/* SMALL ARTICLES */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            marginBottom: 80,
            alingItems: 'start',
          }}
        >
          {paged.map(article => (
            <HorizontalArticleCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
        {/* ── PAGINATION ─────────────────────────────────────── */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          alignItems: 'center', gap: 4, paddingBottom: 80,
        }}>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <PaginationBtn key={p} num={p} active={page === p} onClick={() => setPage(p)} />
          ))}
          {page < totalPages && (
            <button
              onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
              style={{
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600,
                color: '#ffffff', background: 'none', border: 'none',
                cursor: 'pointer', padding: '0 8px', lineHeight: '27px',
              }}
            >
              Next
            </button>
          )}
        </div>

      </div>
    </main>
  )
}

// ── Small card: image LEFT + text RIGHT (horizontal) ─────────────
// Matches Figma: 304px wide card = ~120px image + gap + text
function HorizontalArticleCard({
  article,
}: {
  article: typeof ALL_ARTICLES[0]
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '160px 1fr',
        gap: 28,
        alignItems: 'start',
      }}
    >
      {/* IMAGE */}
      <div
        style={{
          width: 160,
          height: 210,
          overflow: 'hidden',
          background: '#181818',
        }}
      >
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            transition: '.4s',
          }}
        />
      </div>

      {/* CONTENT */}
      <div>
        <h3
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.25,
            marginTop: 0,
            marginBottom: 12,
          }}
        >
          {article.title}
        </h3>

        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 14,
            color: '#bdbdbd',
            lineHeight: '30px',
            marginBottom: 10,
          }}
        >
          {article.excerpt.slice(0, 90)}...
        </p>

        <DiscoverMore
          to={`/journal/${article.slug}`}
        />
      </div>
    </div>
  )
}


// ── Pagination button ─────────────────────────────────────────────
function PaginationBtn({
  num, active, onClick,
}: {
  num: number; active: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 28, height: 28,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT_BODY, fontSize: 14, fontWeight: 600, color: '#ffffff',
        background: 'none', cursor: 'pointer', border: 'none',
        outline: active ? '2px solid #ffffff' : 'none',
        outlineOffset: active ? '-2px' : '0',
        overflow: 'hidden',
        transition: 'outline 0.15s',
      }}
    >
      {num}
    </button>
  )
}