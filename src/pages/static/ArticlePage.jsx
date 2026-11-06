import { Link, useParams } from 'react-router-dom';
import PageShell from './PageShell';
import Button from '../../components/Button';
import { POSTS } from './blogData';

const ArticlePage = () => {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.id === slug) || POSTS[0];

  return (
    <PageShell>
      <div className="wrap pg-top">
        <div className="article">
          <Link className="co-back" to="/blog">← Back to Blog</Link>
          <span className="tagline">{p.tag}</span>
          <h1 className="d2">{p.title}</h1>
          <img className="art-img" src={p.img} alt="" />
          <div className="prose">
            <p className="lede">{p.intro}</p>
            {p.body.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="pub-cta deep" style={{ marginTop: 12 }}>
            <h2 className="d4">Had an Experience? Tell Africa.</h2>
            <Button to="/write-review" variant="accent" icon="pen-line">Write a Review</Button>
          </div>
        </div>
      </div>
      <div style={{ height: 'clamp(56px,7vw,96px)' }} />
    </PageShell>
  );
};

export default ArticlePage;
