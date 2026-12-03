import {ArrowRight, ChevronDown} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import NotFound from './NotFound.jsx';
import {insightPosts} from '../data/insights.js';

export default function InsightArticle() {
  const {slug} = useParams();
  const post = insightPosts.find((item) => item.slug === slug);

  if (!post) return <NotFound />;
  const relatedPosts = post.relatedSlugs
    .map((relatedSlug) => insightPosts.find(({slug: postSlug}) => postSlug === relatedSlug))
    .filter((relatedPost) => relatedPost !== undefined);

  return (
    <>
      <SEO
        title={post.title}
        description={post.description}
        path={`/insights/${post.slug}`}
        type="article"
        schemaType="article"
        articleSection={post.category}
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
          <section className="insight-article-checklist">
            <h2>{post.checklistTitle}</h2>
            <ul>{post.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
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
      <div className="insight-article-support section-wrap">
        <div className="container">
          <section className="insight-article-faqs" aria-labelledby="insight-faq-title">
            <h2 id="insight-faq-title">Frequently asked questions</h2>
            <div className="insight-faq-list">
              {post.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="insight-article-references" aria-labelledby="insight-references-title">
            <h2 id="insight-references-title">Trusted references</h2>
            <ul>{post.references.map(({label, href}) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
            ))}</ul>
          </section>
          {relatedPosts.length > 0 && (
            <section className="insight-related" aria-labelledby="insight-related-title">
              <h2 id="insight-related-title">Related guides</h2>
              <ul>{relatedPosts.map(({slug: relatedSlug, title, excerpt}) => (
                <li key={relatedSlug}>
                  <Link to={`/insights/${relatedSlug}`}><strong>{title}</strong><span>{excerpt}</span></Link>
                </li>
              ))}</ul>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
