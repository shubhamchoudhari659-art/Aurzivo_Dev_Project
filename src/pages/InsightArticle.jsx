import {ArrowRight} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import NotFound from './NotFound.jsx';
import {insightPosts} from '../data/insights.js';

export default function InsightArticle() {
  const {slug} = useParams();
  const post = insightPosts.find((item) => item.slug === slug);

  if (!post) return <NotFound />;

  return (
    <>
      <SEO
        title={post.title}
        description={post.description}
        path={`/insights/${post.slug}`}
        type="article"
        schemaType="article"
      />
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} />
      <main className="insight-article-page section-wrap">
        <article className="container">
          <p className="insight-article-note">General information only. Confirm project-specific requirements with the relevant professional or authorized partner.</p>
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <aside className="insight-article-cta">
            <div>
              <h2>Need help with your next step?</h2>
              <p>Share your requirements with AURZIVO and discuss a practical way forward.</p>
            </div>
            <Link className="button button-green" to={post.ctaPath}>
              {post.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </article>
      </main>
    </>
  );
}
