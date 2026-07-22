import Link from 'next/link';

export default function Header() {
  return (
    <header style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '1000px', margin: '0 auto' }}>
        <Link href="/" style={{ fontWeight: 'bold', fontSize: '20px' }}>
          Electrify Comfort
        </Link>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
        </div>
      </nav>
    </header>
  );
}