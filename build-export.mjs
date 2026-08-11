import { readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const root = process.argv[2]
  ? `${process.argv[2].replace(/\/$/, '')}/`
  : new URL('.', import.meta.url).pathname;
const origin = 'https://www.hvacrgroup.com.au';
const htmlFiles = readdirSync(root).filter((name) => name.endsWith('.html')).sort();
const cleanPath = (file) => file === 'index.html' ? '/' : `/${file.slice(0, -5)}`;

const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${origin}/#organisation`,
  name: 'HVACR Group',
  url: `${origin}/`,
  logo: `${origin}/hvacr-logo-web.webp`,
  image: `${origin}/social-share.png`,
  telephone: '+61-1300-227-600',
  email: 'info@hvacrgroup.com.au',
  areaServed: { '@type': 'AdministrativeArea', name: 'South East Queensland' },
  sameAs: [
    'https://www.acrorefrigeration.com.au/',
    'https://www.shelair.com.au/',
    'https://www.beerworks.au/',
    'https://www.koolacube.com.au/'
  ]
};

for (const file of htmlFiles) {
  const path = cleanPath(file);
  const canonical = `${origin}${path}`;
  let html = readFileSync(`${root}${file}`, 'utf8');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || 'HVACR Group').replace(/&amp;/g, '&');
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || 'Commercial refrigeration, air conditioning, beer systems, electrical support and cold-room solutions across South East Queensland.';
  const ogType = html.match(/<meta property="og:type" content="([^"]*)"/i)?.[1] || 'website';

  // Keep the existing visible content and design. Convert every internal route to the
  // preferred clean URL, leaving assets, telephone, mail and external links untouched.
  html = html.replace(/(href=["'])\/index\.html(["'#?])/gi, '$1/$2');
  html = html.replace(/(href=["'])\/([a-z0-9-]+)\.html(["'#?])/gi, '$1/$2$3');
  html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}">`);

  // Remove only the global social/schema tags so the script can be safely rerun.
  // Page-specific Article and FAQ schema is deliberately retained.
  html = html.replace(/\s*<meta (?:property="og:(?:title|description|type|url|image|image:width|image:height|locale)"|name="twitter:(?:card|title|description|image)")[^>]*>/gi, '');
  html = html.replace(/\s*<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"Organization","@id":"https:\/\/www\.hvacrgroup\.com\.au\/#organisation"[\s\S]*?<\/script>/gi, '');

  const social = [
    `<meta property="og:title" content="${title.replace(/"/g, '&quot;')}">`,
    `<meta property="og:description" content="${description.replace(/"/g, '&quot;')}">`,
    `<meta property="og:type" content="${ogType}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${origin}/social-share.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:locale" content="en_AU">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}">`,
    `<meta name="twitter:description" content="${description.replace(/"/g, '&quot;')}">`,
    `<meta name="twitter:image" content="${origin}/social-share.png">`,
    `<script type="application/ld+json">${JSON.stringify(organisationSchema)}</script>`
  ].join('\n');

  html = html.replace(/(<link rel="canonical"[^>]*>)/i, `$1\n${social}`);
  writeFileSync(`${root}${file}`, html);
}

const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
for (const file of htmlFiles) sitemap.push(`  <url><loc>${origin}${cleanPath(file)}</loc></url>`);
sitemap.push('</urlset>', '');
writeFileSync(`${root}sitemap.xml`, sitemap.join('\n'));

writeFileSync(`${root}robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);

writeFileSync(`${root}vercel.json`, JSON.stringify({
  cleanUrls: true,
  trailingSlash: false,
  redirects: [
    { source: '/index.html', destination: '/', permanent: true },
    { source: '/:path*.html', destination: '/:path*', permanent: true }
  ],
  headers: [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' }
      ]
    }
  ]
}, null, 2) + '\n');

writeFileSync(`${root}README.md`, `# HVACR Group website export\n\nThis export reproduces the current live design and page content, with technical SEO corrections.\n\n- Canonical URLs, Open Graph URLs and sitemap entries use clean URLs.\n- Vercel redirects legacy .html URLs to their clean equivalents.\n- Every page has Open Graph and X/Twitter sharing metadata.\n- Every page includes HVACR Group organisation schema.\n\nDeploy the contents of this folder as the repository root.\n`);
