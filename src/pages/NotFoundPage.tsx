import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <main style={{
      paddingTop: 160, paddingBottom: 120,
      minHeight: '80vh', background: '#080e0d',
      textAlign: 'center',
    }}>
      <div className="container">
        <div style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 'clamp(80px, 15vw, 180px)',
          fontWeight: 800, color: '#0f1f1c',
          lineHeight: 1, marginBottom: 24,
          letterSpacing: '-0.04em',
        }}>
          404
        </div>
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 'clamp(24px, 3vw, 40px)',
          fontWeight: 700, color: '#ffffff', marginBottom: 16,
        }}>
          Page Not Found
        </h1>
        <p style={{
          fontFamily: 'Inter, sans-serif', fontSize: 16,
          color: '#777777', marginBottom: 40, maxWidth: 400, margin: '0 auto 40px',
        }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button variant="outline" iconRight={true}>Back to Home</Button>
        </Link>
      </div>
    </main>
  )
}
