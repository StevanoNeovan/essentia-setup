/**
 * AuthLayout
 * Untuk halaman Login dan Register — tanpa Navbar/Footer.
 */
export default function AuthLayout({ children }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#0a1412' }}
    >
      {children}
    </div>
  );
}
