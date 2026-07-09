import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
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
    content: `Essentia was created from an understanding that fragrance is never just about aroma. It is about presence—how you enter a room, how you linger in someone's memory, and how you feel within yourself. Scent has the quiet power to express what words often cannot, and Essentia exists to honor that subtle language.`,
    content2: `Every Essentia fragrance is composed with intention. From the opening notes that create the first impression, to the heart that reveals character, and finally the base that stays close to the skin, each layer is designed to evolve naturally over time. We believe a fragrance should move with you, not overpower you—enhancing your identity rather than defining it.\n\nOur approach to perfumery is rooted in balance and restraint. We carefully select ingredients that feel refined yet modern, soft yet distinctive. This balance allows Essentia scents to feel personal, almost instinctive, adapting to different moods, moments, and environments. Whether worn in stillness or motion, each scent becomes part of your rhythm.`,
    content3: `Essentia also reflects a mindful way of living. In a fast-moving world, fragrance becomes a pause—a moment to reconnect with your senses and ground yourself in the present. Applying perfume is not a routine, but a ritual: an intentional act of self-awareness and quiet confidence.\n\nMore than a product, Essentia is an experience. It invites you to explore scent as an extension of who you are, not as a statement to be announced, but as a presence to be felt. Because true elegance is not loud—it is lasting.`,
    image2: '/assets/images/journal/ritual-2.jpg',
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
    content: `Essentia was created from an understanding that fragrance is never just about aroma. It is about presence—how you enter a room, how you linger in someone's memory, and how you feel within yourself. Scent has the quiet power to express what words often cannot, and Essentia exists to honor that subtle language.`,
    content2: `Every Essentia fragrance is composed with intention. From the opening notes that create the first impression, to the heart that reveals character, and finally the base that stays close to the skin, each layer is designed to evolve naturally over time. We believe a fragrance should move with you, not overpower you—enhancing your identity rather than defining it.\n\nOur approach to perfumery is rooted in balance and restraint. We carefully select ingredients that feel refined yet modern, soft yet distinctive. This balance allows Essentia scents to feel personal, almost instinctive, adapting to different moods, moments, and environments. Whether worn in stillness or motion, each scent becomes part of your rhythm.`,
    content3: `Essentia also reflects a mindful way of living. In a fast-moving world, fragrance becomes a pause—a moment to reconnect with your senses and ground yourself in the present. Applying perfume is not a routine, but a ritual: an intentional act of self-awareness and quiet confidence.\n\nMore than a product, Essentia is an experience. It invites you to explore scent as an extension of who you are, not as a statement to be announced, but as a presence to be felt. Because true elegance is not loud—it is lasting.`,
    image2: '/assets/images/journal/signature-2.jpg',
  },
]

const ARTICLES_FULL = ALL_ARTICLES.map(a => ({
  ...a,
  content:  (a as any).content  || `Essentia was created from an understanding that fragrance is never just about aroma.`,
  content2: (a as any).content2 || `Every Essentia fragrance is composed with intention.`,
  content3: (a as any).content3 || `Essentia also reflects a mindful way of living.`,
  image2:   (a as any).image2   || a.image,
}))

const PAGE_SIZE = 2

function DiscoverMore({ to }: { to: string }) {
  const [h, setH] = useState(false)
  return (
    <Link
      to={to}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 400,
        color: h ? '#d4bc85' : '#C6A667',
        textDecoration: 'underline', lineHeight: '57px',
        transition: 'color 0.2s', display: 'inline-block',
      }}
    >
      DISCOVER MORE
    </Link>
  )
}

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [page, setPage] = useState(1)

  const article = ARTICLES_FULL.find(a => a.slug === slug) ?? ARTICLES_FULL[0]
  const moreStories = ARTICLES_FULL.filter(a => a.slug !== article.slug)
  const totalPages  = Math.ceil(moreStories.length / PAGE_SIZE)
  const paged       = moreStories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <main
      id="article-detail"
      style={{ background: '#000000', minHeight: '100vh', paddingTop: 72 }}
    >
      <div className="article__container" style={{ maxWidth: 1440, margin: '0 auto', padding: '0 64px' }}>

        {/* ── ARTICLE TITLE ─────────────────────────────────────── */}
        <h1
          className="article__title"
          style={{
            fontFamily: FONT_DISPLAY, fontSize: 64, fontWeight: 700,
            color: '#ffffff', lineHeight: '57px',
            textAlign: 'center', margin: '48px 0 40px', padding: '0 80px',
          }}
        >
          {article.title}
        </h1>

        {/* ── PARAGRAPH 1 ───────────────────────────────────────── */}
        <p
          className="article__body-text"
          style={{
            fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400,
            color: '#ffffff', lineHeight: '27px',
            textAlign: 'justify', margin: '0 104px 40px',
          }}
        >
          {article.content}
        </p>

        {/* ── HERO IMAGE ────────────────────────────────────────── */}
        <div
          className="article__hero-image"
          style={{
            width: '100%', maxWidth: 1092, height: 431,
            margin: '0 auto 40px', background: '#181818', overflow: 'hidden',
          }}
        >
          <img
            src={article.image} alt={article.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* ── PARAGRAPH 2 ───────────────────────────────────────── */}
        <div
          className="article__body-text"
          style={{
            fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400,
            color: '#ffffff', lineHeight: '27px',
            textAlign: 'justify', margin: '0 104px 40px', whiteSpace: 'pre-line',
          }}
        >
          {article.content2}
        </div>

        {/* ── SPLIT: TEXT LEFT + IMAGE RIGHT ────────────────────── */}
        <div
          className="article__split"
          style={{
            display: 'grid', gridTemplateColumns: '1fr 523px',
            gap: 64, alignItems: 'start', margin: '0 0 80px',
          }}
        >
          <div
            className="article__split-text"
            style={{
              fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400,
              color: '#ffffff', lineHeight: '27px',
              textAlign: 'justify', whiteSpace: 'pre-line', paddingLeft: 104,
            }}
          >
            {article.content3}
          </div>

          <div
            className="article__split-image"
            style={{
              width: 523, height: 401,
              background: '#181818', overflow: 'hidden', flexShrink: 0,
            }}
          >
            <img
              src={article.image2} alt={article.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>

        {/* ── MORE STORIES ──────────────────────────────────────── */}
        <h2 style={{
          fontFamily: FONT_DISPLAY, fontSize: 36, fontWeight: 500,
          color: '#ffffff', lineHeight: '57px', margin: '0 0 32px',
        }}>
          More Stories to Explore
        </h2>

        <div className="article__more-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginBottom: 48 }}>
          {paged.map(a => (
            <MoreStoryCard key={a.id} article={a} />
          ))}
        </div>

        {/* ── PAGINATION ─────────────────────────────────────────── */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, paddingBottom: 80 }}>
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

      <style>{`
        @media (max-width: 768px) {
          .article__container {
            padding: 0 20px !important;
          }
          .article__title {
            font-size: 28px !important;
            line-height: 1.2 !important;
            padding: 0 !important;
            margin: 32px 0 24px !important;
          }
          .article__body-text {
            font-size: 16px !important;
            line-height: 1.65 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .article__hero-image {
            height: 220px !important;
            margin-bottom: 28px !important;
          }
          .article__split {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            margin-bottom: 48px !important;
          }
          .article__split-text {
            padding-left: 0 !important;
            font-size: 16px !important;
            line-height: 1.65 !important;
          }
          .article__split-image {
            width: 100% !important;
            height: 240px !important;
          }
          .article__more-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .article__container {
            padding: 0 32px !important;
          }
          .article__title {
            font-size: 42px !important;
            padding: 0 20px !important;
          }
          .article__body-text {
            margin-left: 40px !important;
            margin-right: 40px !important;
            font-size: 18px !important;
          }
          .article__hero-image {
            height: 320px !important;
          }
          .article__split {
            grid-template-columns: 1fr 360px !important;
            gap: 40px !important;
          }
          .article__split-text {
            padding-left: 40px !important;
            font-size: 18px !important;
          }
          .article__split-image {
            width: 100% !important;
            height: 320px !important;
          }
          .article__more-grid {
            gap: 36px !important;
          }
        }
      `}</style>
    </main>
  )
}

// ── More Story Card ───────────────────────────────────────────────
function MoreStoryCard({ article }: { article: typeof ARTICLES_FULL[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="more-story-card"
      style={{
        display: 'grid', gridTemplateColumns: '304px 1fr',
        gap: 28, alignItems: 'start',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
        transform: hovered ? 'translateX(4px)' : 'translateX(0)',
      }}
    >
      <div
        className="more-story-card__image"
        style={{ width: 304, height: 350, background: '#181818', overflow: 'hidden', flexShrink: 0 }}
      >
        <img
          src={article.image} alt={article.title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      </div>

      <div style={{ paddingTop: 8 }}>
        <h3 style={{
          fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700,
          color: '#ffffff', lineHeight: '33.6px', marginTop: 0, marginBottom: 12,
        }}>
          {article.title}
        </h3>
        <p style={{
          fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
          color: '#ffffff', lineHeight: '27px', marginTop: 0, marginBottom: 0,
        }}>
          {article.excerpt.slice(0, 100)}....
        </p>
        <DiscoverMore to={`/journal/${article.slug}`} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .more-story-card {
            grid-template-columns: 120px 1fr !important;
            gap: 16px !important;
          }
          .more-story-card__image {
            width: 120px !important;
            height: 160px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .more-story-card {
            grid-template-columns: 200px 1fr !important;
          }
          .more-story-card__image {
            width: 200px !important;
            height: 240px !important;
          }
        }
      `}</style>
    </div>
  )
}

function PaginationBtn({ num, active, onClick }: { num: number; active: boolean; onClick: () => void }) {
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
        overflow: 'hidden', transition: 'outline 0.15s',
      }}
    >
      {num}
    </button>
  )
}