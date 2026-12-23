import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { portfolio } from '../src/data/portfolio.js'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const projectDir = path.resolve(scriptDir, '..')
const publicDir = path.join(projectDir, 'public')
const blogData = JSON.parse(await fs.readFile(path.join(projectDir, 'src/data/blog.json'), 'utf8'))
const siteUrl = 'https://mohdazim.vercel.app'

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderInlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
}

function renderMarkdown(content) {
  const codeBlocks = []
  const protectedContent = content.replace(/```[a-z0-9+-]*\r?\n([\s\S]*?)\r?\n```/gi, (_, source) => {
    codeBlocks.push(source)
    return `\n\n__CODE_BLOCK_${codeBlocks.length - 1}__\n\n`
  })
  const formattedContent = protectedContent.replace(/(^|\n)(#{1,6}\s+[^\n]+)\n/g, '$1$2\n\n')
  const blocks = formattedContent.trim().split(/\n\s*\n/)

  return blocks.map((block) => {
    const trimmed = block.trim()
    const codeBlock = trimmed.match(/^__CODE_BLOCK_(\d+)__$/)
    if (codeBlock) {
      return `<pre><code>${escapeHtml(codeBlocks[Number(codeBlock[1])])}</code></pre>`
    }

    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/)
    if (heading) {
      const level = Math.min(Math.max(heading[1].length - 1, 2), 6)
      return `<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`
    }

    const tableRows = trimmed.split('\n').filter((line) => line.trim().startsWith('|') && line.trim().endsWith('|'))
    if (tableRows.length >= 2 && /^\|[\s:|-]+\|$/.test(tableRows[1].trim())) {
      const cells = (line) => line.trim().slice(1, -1).split('|').map((cell) => cell.trim())
      const headers = cells(tableRows[0])
      const rows = tableRows.slice(2).map(cells)
      return `<div class="table-wrap"><table><thead><tr>${headers.map((cell) => `<th scope="col">${renderInlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    }

    const lines = trimmed.split('\n')
    const renderedLines = []
    let paragraphLines = []
    let listItems = []
    let listTag = ''

    const flushParagraph = () => {
      if (paragraphLines.length) {
        renderedLines.push(`<p>${renderInlineMarkdown(paragraphLines.join(' '))}</p>`)
        paragraphLines = []
      }
    }

    const flushList = () => {
      if (listItems.length) {
        renderedLines.push(`<${listTag}>${listItems.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</${listTag}>`)
        listItems = []
        listTag = ''
      }
    }

    for (const line of lines) {
      const item = line.match(/^\s*(?:([-*])|(\d+\.))\s+(.+)$/)
      if (!item) {
        flushList()
        paragraphLines.push(line.trim())
        continue
      }

      flushParagraph()
      const nextTag = item[2] ? 'ol' : 'ul'
      if (listTag && listTag !== nextTag) flushList()
      listTag = nextTag
      listItems.push(item[3])
    }

    flushParagraph()
    flushList()
    return renderedLines.join('\n')
  }).join('\n')
}

function renderComparison(comparison) {
  if (!comparison) return ''
  return `<section aria-labelledby="comparison-heading"><h2 id="comparison-heading">How do the options compare?</h2><div class="table-wrap"><table><thead><tr>${comparison.headers.map((cell) => `<th scope="col">${escapeHtml(cell)}</th>`).join('')}</tr></thead><tbody>${comparison.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`
}

function renderFaqs(faqs) {
  if (!faqs?.length) return ''
  return `<section aria-labelledby="faq-heading"><h2 id="faq-heading">Frequently asked questions</h2>${faqs.map((faq) => `<section><h2>${escapeHtml(faq.question)}</h2><p>${escapeHtml(faq.answer)}</p></section>`).join('')}</section>`
}

for (const post of blogData) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.id)) {
    throw new Error(`Invalid blog post id: ${post.id}`)
  }

  const url = `${siteUrl}/blog/${post.id}/`
  const description = escapeHtml(post.excerpt)
  const publishedAt = new Date(`${post.date}T00:00:00.000Z`).toISOString()
  const updatedAt = new Date(`${post.updatedDate ?? post.date}T00:00:00.000Z`).toISOString()
  const relatedPosts = (post.seo?.related ?? [])
    .map((id) => blogData.find((candidate) => candidate.id === id))
    .filter(Boolean)
  const answer = post.seo?.answer ?? post.excerpt
  const bodyContent = post.content.trim().replace(/^[\s\S]*?(?=\n\s*\n|$)\n?\s*/, '')
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: post.title,
        description: post.excerpt,
        image: `${siteUrl}/og-image.png`,
        datePublished: publishedAt,
        dateModified: updatedAt,
        author: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: 'Mohd Azim',
          url: `${siteUrl}/`,
          sameAs: [
            'https://www.linkedin.com/in/mohd-azim-922373204',
            'https://github.com/Mohd-Azim',
          ],
        },
        publisher: { '@id': `${siteUrl}/#person` },
        articleSection: post.category,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/#blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  }
  const references = (post.seo?.references ?? []).map((reference) => (
    `<li><a href="${escapeHtml(reference.url)}" rel="noopener noreferrer">${escapeHtml(reference.name)}</a></li>`
  )).join('\n')
  const related = relatedPosts.map((relatedPost) => (
    `<li><a href="/blog/${escapeHtml(relatedPost.id)}/">${escapeHtml(relatedPost.title)}</a></li>`
  )).join('\n')
  const codeExample = post.seo?.example
    ? `<section aria-labelledby="example-heading"><h2 id="example-heading">${escapeHtml(post.seo.exampleTitle)}</h2><p class="version">Version target: ${escapeHtml(post.seo.version)}</p><pre><code>${escapeHtml(post.seo.example)}</code></pre></section>`
    : ''
  const comparison = renderComparison(post.seo?.comparison)
  const faqs = renderFaqs(post.seo?.faqs)
  const html = `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <title>${escapeHtml(post.title)} | Mohd Azim</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${escapeHtml(post.title)}">
    <meta property="og:description" content="${description}">
    <meta property="og:site_name" content="Mohd Azim">
    <meta property="og:image" content="${siteUrl}/og-image.png">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="article:published_time" content="${publishedAt}">
    <meta property="article:modified_time" content="${updatedAt}">
    <meta property="article:author" content="${siteUrl}/">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(post.title)}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${siteUrl}/og-image.png">
    <script type="application/ld+json">${JSON.stringify(structuredData)}</script>
    <link rel="alternate" type="application/rss+xml" title="Mohd Azim — Backend Engineering Articles" href="${siteUrl}/rss.xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      :root { color-scheme: light; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; color: #1a1e25; background: #f2efe8; }
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; scroll-padding-top: 8rem; }
      body { margin: 0; color: #1a1e25; background: #f2efe8; line-height: 1.75; }
      a { color: #e25d12; }
      .site-header { position: sticky; top: 0; z-index: 10; border-bottom: 1px solid #c9c1b4; background: rgb(242 239 232 / 94%); backdrop-filter: blur(16px); }
      .nav-shell { width: min(100% - 2rem, 1200px); min-height: 4.5rem; margin-inline: auto; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: .25rem 1rem; padding-block: .5rem; }
      .brand { color: #1a1e25; text-decoration: none; font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: .9rem; font-weight: 500; white-space: nowrap; }
      .section-nav { grid-column: 1 / -1; grid-row: 2; display: flex; gap: 1.25rem; overflow-x: auto; padding: .35rem 0 .6rem; white-space: nowrap; scrollbar-width: none; }
      .section-nav::-webkit-scrollbar { display: none; }
      .section-nav a { color: #625e57; font-size: .8rem; text-decoration: none; transition: color .2s; }
      .section-nav a:hover, .section-nav a:focus-visible { color: #e25d12; }
      .back-link { justify-self: end; border: 1px solid #e25d12; border-radius: .25rem; padding: .45rem .7rem; color: #a63e08; font-size: .8rem; font-weight: 600; text-decoration: none; white-space: nowrap; transition: background .2s, color .2s; }
      .back-link:hover, .back-link:focus-visible { color: #fffaf3; background: #e25d12; }
      main, footer { width: min(100% - 2rem, 760px); margin-inline: auto; }
      main { padding-block: 2rem 4rem; }
      nav[aria-label="Breadcrumb"] { margin-bottom: 2rem; color: #625e57; font-size: .9rem; }
      nav[aria-label="Breadcrumb"] a { text-decoration: none; }
      .eyebrow, .meta { color: #625e57; font-size: .9rem; }
      h1, h2, h3, h4 { font-family: "Playfair Display", Georgia, "Times New Roman", serif; letter-spacing: -.01em; }
      h1 { font-size: clamp(2rem, 7vw, 3.25rem); line-height: 1.15; margin: .5rem 0 1rem; text-wrap: balance; }
      .excerpt { color: #494640; font-size: 1.15rem; }
      article { margin-top: 2.5rem; }
      article h2 { font-size: 1.5rem; line-height: 1.35; margin: 2rem 0 .75rem; scroll-margin-top: 8rem; }
      article h3, article h4 { line-height: 1.4; margin-top: 1.75rem; scroll-margin-top: 8rem; }
      article p, article li { color: #1a1e25; }
      article li { margin-block: .5rem; }
      pre { overflow-x: auto; padding: 1rem; border: 1px solid #c9c1b4; border-radius: .25rem; background: #e8e2d7; color: #1a1e25; }
      .table-wrap { overflow-x: auto; margin-block: 1rem; }
      table { width: 100%; border-collapse: collapse; text-align: left; }
      th, td { padding: .65rem; border: 1px solid #c9c1b4; vertical-align: top; }
      th { background: #e8e2d7; }
      .version { color: #625e57; font-size: .9rem; }
      code { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; }
      footer { border-top: 1px solid #c9c1b4; padding-block: 1.5rem 2rem; color: #494640; }
      footer a { text-decoration: none; }
      @media (min-width: 900px) {
        .nav-shell { display: flex; gap: 1.5rem; }
        .section-nav { flex: 1; justify-content: center; gap: clamp(.6rem, 1.5vw, 1.25rem); overflow: visible; padding: 0; }
        .section-nav a { font-size: .78rem; }
      }
      @media (max-width: 480px) {
        .nav-shell, main, footer { width: min(100% - 1.5rem, 760px); }
        .brand { font-size: .8rem; }
        .back-link { padding: .4rem .55rem; font-size: .75rem; }
      }
    </style>
  </head>
  <body>
    <header class="site-header">
      <div class="nav-shell">
        <a class="brand" href="/">Mohd Azim <span aria-hidden="true">·</span> Portfolio</a>
        <nav class="section-nav" aria-label="Portfolio sections">
          ${portfolio.navLinks.map((link) => `<a href="/${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`).join('\n          ')}
        </nav>
        <a class="back-link" href="/">&larr; Back to portfolio</a>
      </div>
    </header>
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#blog">Articles</a> / ${escapeHtml(post.title)}</nav>
      <article>
        <header>
          <p class="eyebrow">${escapeHtml(post.category)}</p>
          <h1>${escapeHtml(post.title)}</h1>
          <p class="excerpt">${description}</p>
          <p class="meta">By <a href="/">Mohd Azim</a> · Published <time datetime="${post.date}">${new Date(`${post.date}T00:00:00.000Z`).toLocaleDateString('en-IN', { dateStyle: 'long', timeZone: 'UTC' })}</time> · Updated <time datetime="${post.updatedDate ?? post.date}">${new Date(`${post.updatedDate ?? post.date}T00:00:00.000Z`).toLocaleDateString('en-IN', { dateStyle: 'long', timeZone: 'UTC' })}</time> · ${escapeHtml(post.readTime)}</p>
        </header>
        <p class="answer">${escapeHtml(answer)}</p>
        ${renderMarkdown(bodyContent)}
        ${codeExample}
        ${comparison}
        ${faqs}
        <section aria-labelledby="references-heading"><h2 id="references-heading">Official references</h2><ul>${references}</ul></section>
        <nav aria-labelledby="related-heading"><h2 id="related-heading">Related articles</h2><ul>${related}</ul></nav>
      </article>
    </main>
    <footer>
      <p>Written by Mohd Azim, Senior Software Engineer.</p>
      <p><a href="/#blog">More articles</a> · <a href="/#contact">Contact</a> · <a href="https://www.linkedin.com/in/mohd-azim-922373204" rel="me noopener noreferrer">LinkedIn</a></p>
    </footer>
  </body>
</html>
`

  const outputDir = path.join(publicDir, 'blog', post.id)
  await fs.mkdir(outputDir, { recursive: true })
  await fs.writeFile(path.join(outputDir, 'index.html'), html, 'utf8')
}

const llmsContent = `# Mohd Azim — Senior Software Engineer

> Senior Software Engineer at Quesscorp (client: Airtel Payment Bank), based in Delhi NCR, India.

## About

Mohd Azim is a Senior Software Engineer and Java backend developer specializing in Java, Spring Boot, Kafka, Redis, microservices, fintech, and distributed systems.

## Blog Posts / Technical Writing

${blogData
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .map((post) => `- [${post.title}](${siteUrl}/blog/${post.id}/) — ${post.excerpt}`)
  .join('\n')}

## Contact & Social

- **Email**: mohdazim6309@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/mohd-azim-922373204
- **LeetCode**: https://leetcode.com/u/azimsheikh/
- **GitHub**: https://github.com/Mohd-Azim
- **Website**: ${siteUrl}/
- **Location**: Delhi NCR, India
`

await fs.writeFile(path.join(publicDir, 'llms.txt'), llmsContent, 'utf8')

const escapeXml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')
const feedItems = [...blogData]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/blog/${post.id}/</link>
      <guid isPermaLink="true">${siteUrl}/blog/${post.id}/</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <pubDate>${new Date(`${post.date}T00:00:00.000Z`).toUTCString()}</pubDate>
    </item>`)
  .join('\n')
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Mohd Azim — Backend Engineering Articles</title>
    <link>${siteUrl}/#blog</link>
    <description>Articles on Java, Spring Boot, Kafka, Redis, fintech, and distributed systems.</description>
    <language>en-IN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${feedItems}
  </channel>
</rss>
`

await fs.writeFile(path.join(publicDir, 'rss.xml'), rss, 'utf8')

console.log(`Generated ${blogData.length} standalone blog pages, llms.txt, and rss.xml`)
