import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>CBME Atlas (Skeleton)</h1>
      <p>
        Đây là khung sườn repo theo kiến trúc CBME Atlas: Next.js App Router + Supabase + modules (domain).
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
        <Link href="/(auth)/login" style={{ padding: 10, border: '1px solid #ddd', borderRadius: 10 }}>
          Login (mock)
        </Link>
        <Link href="/(dashboard)/student" style={{ padding: 10, border: '1px solid #ddd', borderRadius: 10 }}>
          Student dashboard
        </Link>
        <Link href="/(dashboard)/qa" style={{ padding: 10, border: '1px solid #ddd', borderRadius: 10 }}>
          QA dashboard
        </Link>
      </div>

      <hr style={{ margin: '20px 0' }} />

      <p>
        API demo: <code>/api/health</code> và <code>/api/curriculum/demo</code>
      </p>
    </main>
  );
}
