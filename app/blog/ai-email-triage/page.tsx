import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { TocSync } from './TocSync';

const SLUG = 'ai-email-triage';
const TITLE = 'AI Email Triage';
const DESCRIPTION =
  'Learn how AI can transform inbox management by automating email triage, improving prioritization, and reducing manual effort.';
const PUBLISHED = '2026-12-30';
const THUMBNAIL = '/thumbnails/december-29/adminstaffingsolutions-ai-email-triage.webp';
const CANONICAL = 'https://adminstaffingsolutions.com/blog/ai-email-triage';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    publishedTime: PUBLISHED,
    images: [{ url: THUMBNAIL, width: 1200, height: 630, alt: 'AI Email Triage' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [THUMBNAIL],
  },
};

type Block =
  | { type: 'h2' | 'h3'; text: string; id: string }
  | { type: 'p'; text: string }
  | { type: 'table'; rows: string[][] }
  | { type: 'ol'; items: string[] };

const idFor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function parseMarkdown(source: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of source.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const raw = chunk.trim();
    if (!raw) continue;
    if (raw.startsWith('# ')) continue;
    if (raw.startsWith('### ')) {
      const text = raw.slice(4).trim();
      blocks.push({ type: 'h3', text, id: idFor(text) });
      continue;
    }
    if (raw.startsWith('## ')) {
      const text = raw.slice(3).trim();
      blocks.push({ type: 'h2', text, id: idFor(text) });
      continue;
    }
    const lines = raw.split('\n');
    if (lines.every((line) => line.trim().startsWith('|'))) {
      const rows = lines
        .map((line) =>
          line
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim())
        )
        .filter((cells) => !cells.every((cell) => /^:?-{3,}:?$/.test(cell)));
      blocks.push({ type: 'table', rows });
      continue;
    }
    if (lines.every((line) => /^\d+\.\s+/.test(line.trim()))) {
      blocks.push({ type: 'ol', items: lines.map((line) => line.trim().replace(/^\d+\.\s+/, '')) });
      continue;
    }
    blocks.push({ type: 'p', text: raw.replace(/\n/g, ' ') });
  }
  return blocks;
}

function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    out.push(
      <a key={`link-${key++}`} href={match[2]}>
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Banner({ eyebrow, heading, copy, cta, href }: { eyebrow: string; heading: string; copy: string; cta: string; href: string }) {
  return (
    <div className="ast-banner" data-owner-banner>
      <div className="ast-banner-copy">
        <p className="ast-banner-eyebrow">{eyebrow}</p>
        <p className="ast-banner-title">{heading}</p>
        <p className="ast-banner-copy-text">{copy}</p>
      </div>
      <a className="ast-banner-btn owner-sheet-banner-button" data-banner-cta href={href}>
        {cta}
      </a>
    </div>
  );
}

const CSS = `
#ast-page{--ast-navy:#0b1b33;--ast-yellow:#ffd447;--ast-ink:#121317;--ast-muted:#4b5563;--ast-line:#d9dee8;background:var(--canvas,#fbfbf7);color:#1f2933;padding:28px 0 64px;overflow-x:clip}
#ast-page *{box-sizing:border-box}
#ast-page .ast-container{width:100%;max-width:1320px;margin:0 auto;padding:0 24px}
#ast-page .ast-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,40%);gap:36px;align-items:center;margin:0 0 30px}
#ast-page .ast-hero-copy{min-width:0}
#ast-page .ast-eyebrow{margin:0 0 8px;font-size:12px;line-height:1.4;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#1738c7}
#ast-page .ast-hero h1{margin:0 0 14px;font-size:clamp(2.3rem,4vw,3.3rem);line-height:1.08;letter-spacing:-.02em;color:#0b1b33;text-wrap:balance}
#ast-page .ast-lede{margin:0 0 14px;max-width:60ch;font-size:1.08rem;line-height:1.6;color:#2b3645}
#ast-page .ast-meta{margin:0;font-size:.9rem;line-height:1.6;color:#4b5563}
#ast-page .ast-hero-media{margin:0;width:100%;min-width:0}
#ast-page .ast-hero-media img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:14px;border:1px solid var(--ast-line)}
#ast-page .ast-layout{display:grid;grid-template-columns:minmax(0,1fr) 264px;gap:32px;align-items:start}
#ast-page .ast-main-col{min-width:0}
#ast-page .ast-sidebar{position:sticky;top:108px;height:calc(100vh - 116px);height:calc(100dvh - 116px);align-self:start;display:flex;flex-direction:column;gap:16px;overflow-y:auto;overscroll-behavior:contain;padding:0 2px 4px 0}
#ast-page .ast-toc-card{background:#fff;border:1px solid var(--ast-line);border-radius:12px;padding:16px}
#ast-page .ast-toc-card h2{margin:0 0 10px;font-size:13px;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;color:#1738c7}
#ast-page .ast-toc-nav{display:flex;flex-direction:column;gap:2px}
#ast-page .ast-toc-nav a{display:block;padding:5px 8px;border-left:3px solid transparent;border-radius:6px;font-size:14px;line-height:1.45;color:#1f2933;text-decoration:none}
#ast-page .ast-toc-nav a:hover{background:#f1f4f9}
#ast-page .ast-toc-nav a[aria-current="location"]{background:#eef2fb;border-left-color:#1738c7;color:#1738c7;font-weight:700}
#ast-page .ast-toc-nav a:focus-visible{outline:3px solid #1738c7;outline-offset:2px}
#ast-page .ast-consult{background:#fff;border:1px solid var(--ast-line);border-radius:12px;padding:16px}
#ast-page .ast-consult h2{margin:0 0 8px;font-size:18px;line-height:1.25;letter-spacing:-.01em;color:#0b1b33}
#ast-page .ast-consult p{margin:0 0 12px;font-size:14px;line-height:1.55;color:#374151}
#ast-page .ast-cta{display:inline-flex;align-items:center;justify-content:center;width:100%;min-width:44px;min-height:44px;padding:12px 16px;border:1px solid #0b1b33;border-radius:10px;background:#0b1b33;color:#fff;font-size:14px;font-weight:700;line-height:1.3;text-align:center;text-decoration:none}
#ast-page .ast-mobile-toc{display:none}
#ast-page .ast-article-body{min-width:0;background:#fff;border:1px solid #e5e9f0;border-radius:14px;padding:clamp(22px,3.6vw,44px)}
#ast-page .ast-body h2{margin:2em 0 .6em;font-size:clamp(1.55rem,2.4vw,2rem);line-height:1.2;letter-spacing:-.015em;color:#0b1b33;scroll-margin-top:124px}
#ast-page .ast-body h3{margin:1.6em 0 .5em;font-size:1.22rem;line-height:1.3;letter-spacing:-.01em;color:#0b1b33;scroll-margin-top:124px}
#ast-page .ast-body p{margin:0 0 1.05em;font-size:17px;line-height:1.75;color:#1f2933}
#ast-page .ast-body :is(p,li,td) a{display:inline;color:#1738c7;font-weight:600;text-decoration:underline;text-underline-offset:3px}
#ast-page .ast-table-wrap{max-width:100%;margin:0 0 1.4em;overflow-x:auto}
#ast-page .ast-body table{width:100%;table-layout:fixed;border-collapse:collapse;background:#fff;font-size:14px;line-height:1.5}
#ast-page .ast-body th,#ast-page .ast-body td{border:1px solid var(--ast-line);padding:10px 12px;text-align:left;vertical-align:top;overflow-wrap:anywhere}
#ast-page .ast-body th{background:#f3f6fb;color:#0b1b33;font-size:13px;letter-spacing:.03em}
#ast-page .ast-body th:nth-child(1),#ast-page .ast-body td:nth-child(1){width:15%}
#ast-page .ast-body th:nth-child(2),#ast-page .ast-body td:nth-child(2){width:25%}
#ast-page .ast-body th:nth-child(3),#ast-page .ast-body td:nth-child(3){width:36%}
#ast-page .ast-body th:nth-child(4),#ast-page .ast-body td:nth-child(4){width:24%}
#ast-page .ast-banner{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:22px 0 26px;padding:20px 22px;border-radius:14px;background:var(--ast-navy);color:#fff}
#ast-page .ast-banner-copy{min-width:0}
#ast-page .ast-banner-eyebrow{margin:0 0 6px;font-size:11px;line-height:1.4;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--ast-yellow)}
#ast-page .ast-banner-title{margin:0 0 6px;font-size:1.35rem;line-height:1.25;letter-spacing:-.01em;font-weight:800;color:#fff}
#ast-page .ast-banner-copy-text{margin:0;max-width:62ch;font-size:14px;line-height:1.55;color:#e5e7eb}
#ast-page .ast-banner-btn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:14px 20px;border:1px solid var(--ast-yellow);border-radius:10px;background:var(--ast-yellow);color:var(--ast-navy);font-size:15px;font-weight:800;line-height:1.25;text-align:center;text-decoration:none;white-space:nowrap}
#ast-page .ast-references{margin:0;padding-left:20px;font-size:14px;line-height:1.6;color:#4b5563}
#ast-page .ast-references li{margin:0 0 6px}
#ast-page .ast-references a{color:#1738c7;text-decoration:underline;overflow-wrap:anywhere}
@media(max-width:1023px){
  #ast-page .ast-layout{display:block}
  #ast-page .ast-sidebar{display:none}
  #ast-page .ast-main-col{max-width:860px;margin:0 auto}
  #ast-page .ast-mobile-toc{display:block;position:sticky;top:112px;z-index:45;margin:0 0 20px;background:#fff;border:1px solid var(--ast-line);border-radius:12px;box-shadow:0 8px 24px rgba(11,27,51,.10)}
  #ast-page .ast-mobile-toc summary{list-style:none}
  #ast-page .ast-mobile-toc summary::-webkit-details-marker{display:none}
  #ast-page .ast-mobile-toc .mobile-toc-toggle{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:48px;padding:12px 16px;border:0;border-radius:12px;background:transparent;color:#0b1b33;font:inherit;font-weight:800;cursor:pointer;text-align:left}
  #ast-page .ast-mobile-toc .mobile-toc-toggle:focus-visible{outline:3px solid #1738c7;outline-offset:3px}
  #ast-page .ast-mobile-toc nav{max-height:min(55vh,420px);overflow:auto;overscroll-behavior:contain;padding:4px 8px 10px;border-top:1px solid var(--ast-line)}
  #ast-page .ast-mobile-toc a{display:block;padding:9px 8px;border-radius:8px;font-size:14px;line-height:1.4;color:#1f2933;text-decoration:none}
  #ast-page .ast-mobile-toc a[aria-current="location"]{background:#eef2fb;color:#1738c7;font-weight:700}
  #ast-page .ast-mobile-toc a:focus-visible{outline:3px solid #1738c7;outline-offset:1px}
}
@media(max-width:820px){
  #ast-page .ast-mobile-toc{top:132px}
}
@media(max-width:760px){
  #ast-page{padding:18px 0 48px}
  #ast-page .ast-container{padding:0 16px}
  #ast-page .ast-hero{grid-template-columns:1fr;gap:20px}
  #ast-page .ast-banner{flex-direction:column;align-items:flex-start;padding:18px}
  #ast-page .ast-banner-btn{width:100%;white-space:normal}
  #ast-page .ast-article-body{padding:20px 16px}
}
`;

export default function AIEmailTriagePage() {
  const source = fs.readFileSync(
    path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`),
    'utf8'
  );
  const blocks = parseMarkdown(source);
  const toc = blocks
    .filter((block): block is Extract<Block, { type: 'h2' | 'h3' }> =>
      (block.type === 'h2' || block.type === 'h3') && block.text !== 'References'
    )
    .map((block) => ({ id: block.id, label: block.text, level: block.type }));

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image: `https://adminstaffingsolutions.com${THUMBNAIL}`,
    mainEntityOfPage: CANONICAL,
    author: { '@type': 'Organization', name: 'Admin Staffing Solutions' },
    publisher: { '@type': 'Organization', name: 'Admin Staffing Solutions' },
  };

  const elements: ReactNode[] = [
    <Banner
      key="banner-top"
      eyebrow="Inbox support"
      heading="Want a calmer shared inbox?"
      copy="Our executive administration team can sort, route, and track your mail."
      cta="See executive administration"
      href="/services/executive-administration"
    />,
  ];

  blocks.forEach((block, index) => {
    if (block.type === 'h2' && block.text === 'Popular AI Tools for Email Triage') {
      elements.push(
        <Banner
          key="banner-mid"
          eyebrow="From sorting to support"
          heading="Need help with the daily handoff?"
          copy="We can run the routine sorting and replies for your team."
          cta="Book a free consultation"
          href="/contact-us"
        />
      );
    }
    if (block.type === 'h2' && block.text === 'References') {
      elements.push(
        <Banner
          key="banner-bottom"
          eyebrow="Next step"
          heading="Put your inbox plan to work"
          copy="Tell us where your team needs support and we will help you start."
          cta="Book a free consultation"
          href="/contact-us"
        />
      );
    }
    if (block.type === 'h2') {
      elements.push(
        <h2 key={`h-${index}`} id={block.id}>
          {block.text}
        </h2>
      );
    } else if (block.type === 'h3') {
      elements.push(
        <h3 key={`h-${index}`} id={block.id}>
          {block.text}
        </h3>
      );
    } else if (block.type === 'p') {
      elements.push(<p key={`p-${index}`}>{renderInline(block.text)}</p>);
    } else if (block.type === 'table') {
      const [head, ...body] = block.rows;
      elements.push(
        <div className="ast-table-wrap" key={`t-${index}`}>
          <table>
            <thead>
              <tr>
                {head.map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (block.type === 'ol') {
      elements.push(
        <ol className="ast-references" key={`ol-${index}`}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    }
  });

  return (
    <main id="ast-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }} />
      <div className="ast-container">
        <header id="ast-hero" className="ast-hero">
          <div className="ast-hero-copy">
            <p className="ast-eyebrow">Blog / Inbox management</p>
            <h1>AI Email Triage</h1>
            <p className="ast-lede">{DESCRIPTION}</p>
            <p className="ast-meta">
              Admin Staffing Solutions Editorial Team · Published{' '}
              <time dateTime={PUBLISHED}>December 30, 2026</time> · 9 min read
            </p>
          </div>
          <figure className="ast-hero-media">
            <img
              src={THUMBNAIL}
              alt="AI Email Triage article thumbnail"
              width={1200}
              height={630}
            />
          </figure>
        </header>
        <div className="ast-layout">
          <div className="ast-main-col">
            <details className="mobile-toc ast-mobile-toc" aria-label="Article contents">
              <summary className="mobile-toc-toggle">
                <span>On this page</span>
                <span aria-hidden="true">Open</span>
              </summary>
              <nav id="ast-mobile-toc" aria-label="Article sections">
                {toc.map((item) => (
                  <a key={item.id} data-toc-link href={`#${item.id}`}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>
            <article id="ast-article-body" className="ast-article-body ast-body" data-article-body>
              {elements}
            </article>
          </div>
          <aside id="ast-sidebar" className="ast-sidebar">
            <div className="ast-toc-card">
              <h2>On this page</h2>
              <nav id="ast-toc" className="ast-toc-nav" aria-label="On this page">
                {toc.map((item) => (
                  <a
                    key={item.id}
                    data-toc-link
                    href={`#${item.id}`}
                    style={item.level === 'h3' ? { paddingLeft: 18 } : undefined}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="ast-consult">
              <h2>Need a hand with your inbox?</h2>
              <p>We help teams sort mail, track open threads, and keep replies moving.</p>
              <a className="ast-cta" href="/contact-us">
                Book a free consultation
              </a>
            </div>
          </aside>
        </div>
      </div>
      <TocSync ids={toc.map((item) => item.id)} />
    </main>
  );
}
