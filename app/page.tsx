import { getAllPosts } from '../src/lib/Wordpress';
import Link from 'next/link';

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
      <h1>Electrify Comfort — Blog</h1>
        <div>
          {posts.map((post) => (
            <article key={post.slug} style={{ marginBottom: '32px' }}>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{new Date(post.date).toLocaleDateString()}</p>
              <div dangerouslySetInnerHTML={{ __html: post.excerpt }} />
            
            </article>

          ))}
        </div>
    </main>
  );
}



    




