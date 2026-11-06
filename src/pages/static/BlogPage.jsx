import { Link } from 'react-router-dom';
import PageShell from './PageShell';
import { POSTS } from './blogData';

const BlogPage = () => (
  <PageShell>
    <div className="wrap pg-top">
      <div className="pub-head left">
        <h1 className="d1">The YurSay Blog</h1>
        <p className="lede">Guides for smarter shopping and stronger businesses across Africa.</p>
      </div>
      <div className="posts">
        {POSTS.map((p) => (
          <Link key={p.id} className="post" to={`/blog/${p.id}`}>
            <img src={p.img} alt="" />
            <span className="tagline">{p.tag}</span>
            <span className="d4">{p.title}</span>
            <span className="small">{p.intro}</span>
          </Link>
        ))}
      </div>
    </div>
    <div style={{ height: 'clamp(56px,7vw,96px)' }} />
  </PageShell>
);

export default BlogPage;
