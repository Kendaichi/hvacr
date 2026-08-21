import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { basename, join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');

const excluded = new Set([
  '.git',
  '.github',
  '.vercel',
  'dist',
  'node_modules',
  'build-site.mjs',
  'package.json',
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock',
  'vercel.json',
]);

const HOME_CERTIFICATION = `
<!-- HVACR VETERAN CERTIFICATION START -->
<section class="veteran-cert-section" aria-label="Veteran-owned business certification">
  <div class="veteran-cert-inner">
    <img class="veteran-cert-badge" src="/veteran-owned-certified.webp" alt="Veteran Owned Business Certified">
    <div class="veteran-cert-copy">
      <p class="eyebrow">CERTIFIED VETERAN-OWNED BUSINESS</p>
      <h2>Service built on accountability.</h2>
      <p>HVACR Group is a certified veteran-owned Australian business, bringing disciplined service, clear ownership and one point of accountability to commercial clients.</p>
    </div>
    <div class="veteran-cert-proof" aria-hidden="true">
      <span>VETERAN OWNED</span>
      <strong>BUSINESS CERTIFIED</strong>
    </div>
  </div>
</section>
<!-- HVACR VETERAN CERTIFICATION END -->`;

const FOOTER_CERTIFICATION = `
<!-- HVACR FOOTER VETERAN START -->
<div class="footer-veteran">
  <img src="/veteran-owned-certified.webp" alt="Veteran Owned Business Certified">
  <div>
    <strong>VETERAN-OWNED</strong>
    <span>BUSINESS CERTIFIED</span>
  </div>
</div>
<!-- HVACR FOOTER VETERAN END -->`;

const ABOUT_CERTIFICATION = `
<!-- HVACR ABOUT VETERAN START -->
<div class="service-card veteran-credential-card">
  <img src="/veteran-owned-certified.webp" alt="Veteran Owned Business Certified">
  <div>
    <span class="card-kicker">CERTIFICATION</span>
    <h3>Veteran-Owned Business</h3>
    <p>HVACR Group is certified as a veteran-owned Australian business.</p>
  </div>
</div>
<!-- HVACR ABOUT VETERAN END -->`;

const CERTIFICATION_CSS = `

/* HVACR VETERAN CERTIFICATION START */
:root{--veteran-navy:#090a28;--veteran-gold:#f7bd2b}
.veteran-cert-section{position:relative;background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line);overflow:hidden}
.veteran-cert-section:before{content:"";position:absolute;inset:0 auto 0 0;width:7px;background:linear-gradient(180deg,#ffe63b,var(--veteran-gold))}
.veteran-cert-inner{max-width:var(--max);margin:auto;padding:44px 32px;display:grid;grid-template-columns:104px minmax(0,1fr) 220px;gap:30px;align-items:center}
.veteran-cert-badge{display:block;width:94px;height:auto;filter:drop-shadow(0 12px 18px rgba(9,10,40,.16))}
.veteran-cert-copy .eyebrow{color:#986600;margin:0 0 8px}
.veteran-cert-copy h2{font-size:clamp(30px,3.4vw,46px);line-height:1.04;letter-spacing:-1.8px;margin:0 0 10px;color:var(--ink)}
.veteran-cert-copy p:last-child{max-width:760px;margin:0;color:var(--muted);font-size:17px;line-height:1.55}
.veteran-cert-proof{border-left:1px solid var(--line);padding:12px 0 12px 28px}
.veteran-cert-proof span,.veteran-cert-proof strong{display:block}
.veteran-cert-proof span{font-size:11px;letter-spacing:2px;font-weight:900;color:#7a858b;margin-bottom:8px}
.veteran-cert-proof strong{font-size:18px;line-height:1.22;color:var(--veteran-navy)}
.footer-veteran{display:grid;grid-template-columns:58px 1fr;gap:14px;align-items:center;max-width:300px;margin-top:24px;padding-top:22px;border-top:1px solid #29424d}
.footer-veteran img{display:block;width:58px;height:auto}
.footer-veteran strong,.footer-veteran span{display:block;margin:0}
.footer-veteran strong{color:#fff;font-size:12px;letter-spacing:1.2px}
.footer-veteran span{color:var(--veteran-gold);font-size:10px;letter-spacing:1.4px;margin-top:5px}
.veteran-credential-card{display:grid!important;grid-template-columns:70px minmax(0,1fr);gap:18px;align-items:center;background:var(--veteran-navy)!important;border-top-color:var(--veteran-gold)!important;color:#fff!important}
.veteran-credential-card img{display:block;width:68px;height:auto}
.veteran-credential-card .card-kicker{color:var(--veteran-gold)}
.veteran-credential-card h3{font-size:22px;margin:9px 0 9px;color:#fff}
.veteran-credential-card p{color:#d7dae6!important;margin:0;font-size:15px;line-height:1.45}
@media(max-width:900px){.veteran-cert-inner{grid-template-columns:90px 1fr}.veteran-cert-proof{display:none}.veteran-cert-badge{width:82px}}
@media(max-width:650px){.veteran-cert-inner{grid-template-columns:68px 1fr;gap:18px;padding:32px 22px}.veteran-cert-badge{width:64px}.veteran-cert-copy h2{font-size:28px;letter-spacing:-1px}.veteran-cert-copy p:last-child{font-size:15px}.veteran-credential-card{grid-template-columns:62px 1fr}.veteran-credential-card img{width:60px}}
/* HVACR VETERAN CERTIFICATION END */
`;

const FOOTER_SERVICES = `<div><h3>Services</h3><a href="/commercial-refrigeration">Refrigeration</a><a href="/commercial-air-conditioning">Air Conditioning</a><a href="/commercial-electrical">Electrical</a><a href="/beer-glycol-systems">Beer &amp; Glycol</a><a href="/preventative-maintenance">Preventative Maintenance</a></div>`;

function copySite() {
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (excluded.has(entry.name)) continue;
    cpSync(join(root, entry.name), join(output, entry.name), {
      recursive: true,
    });
  }
}

function listFiles(directory, extension, result = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      listFiles(fullPath, extension, result);
    } else if (entry.name.toLowerCase().endsWith(extension)) {
      result.push(fullPath);
    }
  }
  return result;
}

function removePreviousCertification(html) {
  return html
    .replace(/\s*<!-- HVACR VETERAN CERTIFICATION START -->[\s\S]*?<!-- HVACR VETERAN CERTIFICATION END -->/gi, '')
    .replace(/\s*<!-- HVACR FOOTER VETERAN START -->[\s\S]*?<!-- HVACR FOOTER VETERAN END -->/gi, '')
    .replace(/\s*<!-- HVACR ABOUT VETERAN START -->[\s\S]*?<!-- HVACR ABOUT VETERAN END -->/gi, '');
}

function removeNswLicence(html) {
  html = html.replace(
    /<div\s+class=["']service-card["'][^>]*>\s*<span\s+class=["']card-kicker["'][^>]*>NEW\s+SOUTH\s+WALES<\/span>\s*<h3[^>]*>Contractor\s+Licence<\/h3>\s*<p[^>]*>NSW\s+Contractor\s+licen[cs]e\s*<strong[^>]*>479925C<\/strong>\.?<\/p>\s*<\/div>/gi,
    ''
  );

  html = html.replace(
    /<(span|li|p)\b[^>]*>[^<]*(?:NSW\s+Contractor|479925C)[\s\S]*?<\/\1>/gi,
    ''
  );

  html = html.replace(
    /\s*(?:New\s+South\s+Wales|NSW)\s+(?:Contractor\s+)?licen[cs]e\s*(?:<strong[^>]*>)?479925C(?:<\/strong>)?\.?/gi,
    ''
  );
  html = html.replace(/\s*NSW\s+Contractor\s+479925C\.?/gi, '');
  html = html.replace(/\s*479925C\s*/gi, '');

  return html;
}

function isHvacrPage(html) {
  return (
    /hvacr-logo-web\.webp/i.test(html) &&
    /<footer\s+class=["']footer["']/i.test(html)
  );
}

function insertAfterHomeHero(html) {
  const start = html.search(/<section\s+class=["']home-hero["'][^>]*>/i);
  if (start < 0) return html;

  const end = html.indexOf('</section>', start);
  if (end < 0) return html;

  const position = end + '</section>'.length;
  return html.slice(0, position) + HOME_CERTIFICATION + html.slice(position);
}

function insertFooterCertification(html) {
  const logo = html.search(/<img\s+class=["']footer-logo["'][^>]*>/i);
  if (logo < 0) return html;

  const paragraphEnd = html.indexOf('</p>', logo);
  if (paragraphEnd < 0) return html;

  const wrapperEnd = html.indexOf('</div>', paragraphEnd);
  if (wrapperEnd < 0) return html;

  return html.slice(0, wrapperEnd) + FOOTER_CERTIFICATION + html.slice(wrapperEnd);
}

function insertAboutCertification(html, fileName) {
  if (fileName.toLowerCase() !== 'about.html') return html;

  const marker = html.search(/OUR\s+LICENCES\s+(?:&amp;|&)\s+CREDENTIALS/i);
  if (marker < 0) return html;

  const sectionStart = html.lastIndexOf('<section', marker);
  const sectionEnd = html.indexOf('</section>', marker);
  if (sectionStart < 0 || sectionEnd < 0) return html;

  const section = html.slice(sectionStart, sectionEnd);
  const outerClose = section.lastIndexOf('</div>');
  const gridClose = section.lastIndexOf('</div>', outerClose - 1);
  if (gridClose < 0) return html;

  const position = sectionStart + gridClose;
  return html.slice(0, position) + ABOUT_CERTIFICATION + html.slice(position);
}


const ELECTRICAL_BLOG_SECTION = `<section class="blog-category" id="commercial-electrical"><h2>Commercial Electrical</h2><div class="blog-grid"><a class="blog-card" href="/blog-commercial-electrical-maintenance-checklist"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>Commercial electrical maintenance checklist</h3><p>A practical commercial electrical maintenance checklist covering switchboards, circuits, lighting, outlets, isolators, equipment connections, fault history and planned upgrades.</p><b>Read article →</b></a><a class="blog-card" href="/blog-commercial-switchboard-upgrade-signs"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>Signs a commercial switchboard may need upgrading</h3><p>Know when a commercial switchboard should be reviewed for upgrade, including recurring faults, obsolete components, heat, capacity changes, poor labelling and repeated alterations.</p><b>Read article →</b></a><a class="blog-card" href="/blog-commercial-electrical-fault-finding"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>Commercial electrical fault finding: what good diagnosis looks like</h3><p>A practical guide to commercial electrical fault finding, including recurring trips, intermittent faults, evidence capture, isolation, root cause and repair decisions.</p><b>Read article →</b></a><a class="blog-card" href="/blog-commercial-lighting-maintenance-upgrades"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>Commercial lighting: repair, maintain or upgrade?</h3><p>Decide whether to repair, maintain or upgrade commercial lighting using failure frequency, light quality, energy use, parts support, operating hours and access costs.</p><b>Read article →</b></a><a class="blog-card" href="/blog-electrical-requirements-hvac-refrigeration-installations"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>Electrical planning for commercial HVAC and refrigeration installations</h3><p>Plan the electrical side of commercial HVAC and refrigeration installations early, covering supply, circuits, isolation, controls, access, shutdowns and commissioning.</p><b>Read article →</b></a><a class="blog-card" href="/blog-multi-site-electrical-maintenance-strategy"><span class="card-kicker">COMMERCIAL ELECTRICAL</span><h3>How to build a multi-site commercial electrical maintenance strategy</h3><p>Build a practical multi-site electrical maintenance strategy using common asset data, fault history, service standards, priorities, reporting and planned capital works.</p><b>Read article →</b></a></div></section>`;

const ELECTRICAL_BLOG_URLS = [
  'https://www.hvacrgroup.com.au/blog-commercial-electrical-maintenance-checklist',
  'https://www.hvacrgroup.com.au/blog-commercial-switchboard-upgrade-signs',
  'https://www.hvacrgroup.com.au/blog-commercial-electrical-fault-finding',
  'https://www.hvacrgroup.com.au/blog-commercial-lighting-maintenance-upgrades',
  'https://www.hvacrgroup.com.au/blog-electrical-requirements-hvac-refrigeration-installations',
  'https://www.hvacrgroup.com.au/blog-multi-site-electrical-maintenance-strategy',
];

function updateFooter(html) {
  html = html.replace(
    /<div><h3>Services<\/h3><a href="\/commercial-refrigeration(?:\.html)?">Refrigeration<\/a><a href="\/commercial-air-conditioning(?:\.html)?">Air Conditioning<\/a><a href="\/beer-glycol-systems(?:\.html)?">Beer (?:&|&amp;) Glycol<\/a><a href="\/preventative-maintenance(?:\.html)?">Preventative Maintenance<\/a><\/div>/gi,
    FOOTER_SERVICES
  );

  html = html.replace(
    /One contractor for commercial refrigeration, air conditioning, beer systems, glycol, electrical support and cold-room solutions\./gi,
    'One contractor for commercial refrigeration, air conditioning, commercial electrical, beer systems, glycol and cold-room solutions.'
  );

  return html;
}

function updateElectricalLinksAndLanguage(html) {
  html = html.replace(/href=["']\/electrical-support["']/gi, 'href="/commercial-electrical"');

  html = html.replace(
    /HVACR Group coordinates commercial refrigeration, air conditioning, beer and glycol systems, electrical support and cold-room solutions across South East Queensland\./gi,
    'HVACR Group coordinates commercial refrigeration, air conditioning, commercial electrical, beer and glycol systems and cold-room solutions across South East Queensland.'
  );

  html = html.replace(
    /consolidating refrigeration, HVAC, beer systems and cold-room support/gi,
    'consolidating refrigeration, HVAC, electrical, beer systems and cold-room support'
  );

  return html;
}

function updateHomePage(html, fileName) {
  if (fileName.toLowerCase() !== 'index.html') return html;

  html = html
    .replace(
      /<title>HVACR Group \| One Contractor for Refrigeration, HVAC, Beer Systems &amp; Cold Rooms<\/title>/i,
      '<title>HVACR Group | Refrigeration, HVAC, Electrical &amp; Beer Systems</title>'
    )
    .replace(
      /<meta property="og:title" content="HVACR Group \| One Contractor for Refrigeration, HVAC, Beer Systems & Cold Rooms">/i,
      '<meta property="og:title" content="HVACR Group | Refrigeration, HVAC, Electrical & Beer Systems">'
    )
    .replace(
      /<meta name="twitter:title" content="HVACR Group \| One Contractor for Refrigeration, HVAC, Beer Systems & Cold Rooms">/i,
      '<meta name="twitter:title" content="HVACR Group | Refrigeration, HVAC, Electrical & Beer Systems">'
    )
    .replace(
      /Commercial refrigeration\. Air conditioning\. Beer and glycol systems\. Electrical support\. Cold rooms\./gi,
      'Commercial refrigeration. Air conditioning. Commercial electrical. Beer and glycol systems. Cold rooms.'
    )
    .replace(
      /<div><strong>Need extra cold storage\?<\/strong><span>Call another supplier\.<\/span><\/div>/i,
      '<div><strong>Power or lighting fault?</strong><span>Call an electrician.</span></div>'
    )
    .replace(
      /<a class="service-card" href="\/commercial-electrical"><span class="card-kicker">SERVICE<\/span><h3>Electrical Support<\/h3><p>Electrical capability supporting refrigeration, HVAC and specialist commercial systems\.<\/p><b>View service →<\/b><\/a>/i,
      '<a class="service-card" href="/commercial-electrical"><span class="card-kicker">SERVICE</span><h3>Commercial Electrical</h3><p>Repairs, fault finding, maintenance, lighting, switchboards, circuits, equipment connections and commercial electrical upgrades.</p><b>View service →</b></a>'
    );

  return html;
}

function updateServicesPage(html, fileName) {
  if (fileName.toLowerCase() !== 'services.html') return html;

  html = html
    .replace(
      /commercial refrigeration, HVAC, beer and glycol, electrical support, cold-room construction/gi,
      'commercial refrigeration, HVAC, commercial electrical, beer and glycol, cold-room construction'
    )
    .replace(
      /<a class="service-card" href="\/commercial-electrical"><span class="card-kicker">SERVICE<\/span><h3>Electrical Support<\/h3><p>Electrical capability supporting refrigeration, HVAC and specialist commercial systems\.<\/p><b>View service →<\/b><\/a>/i,
      '<a class="service-card" href="/commercial-electrical"><span class="card-kicker">SERVICE</span><h3>Commercial Electrical</h3><p>Repairs, fault finding, maintenance, lighting, switchboards, circuits, equipment connections and commercial electrical upgrades.</p><b>View service →</b></a>'
    );

  return html;
}


function updateBlogIndex(html, fileName) {
  if (fileName.toLowerCase() !== 'blog.html') return html;

  html = html.replace(
    /Commercial refrigeration, HVAC, cold-room, beer-system and facilities-management articles for South East Queensland operators\./gi,
    'Commercial refrigeration, HVAC, commercial electrical, cold-room, beer-system and facilities-management articles for South East Queensland operators.'
  );

  html = html.replace(
    /Thirty detailed articles covering refrigeration, air conditioning, cold rooms, beer systems, maintenance strategy and multi-site asset planning\./gi,
    'Thirty-six detailed articles covering refrigeration, air conditioning, commercial electrical, cold rooms, beer systems, maintenance strategy and multi-site asset planning.'
  );

  if (!/href=["']#commercial-electrical["']/i.test(html)) {
    html = html.replace(
      /(<a href=["']#commercial-hvac["']>Commercial HVAC<\/a>)(<a href=["']#contractor-strategy["']>Contractor Strategy<\/a>)/i,
      '$1<a href="#commercial-electrical">Commercial Electrical</a>$2'
    );
  }

  if (!/id=["']commercial-electrical["']/i.test(html)) {
    html = html.replace(
      /(<section class=["']blog-category["'] id=["']contractor-strategy["']>)/i,
      ELECTRICAL_BLOG_SECTION + '$1'
    );
  }

  return html;
}

function updateElectricalBlog(html, fileName) {
  if (fileName.toLowerCase() !== 'blog-electrical-faults-hvac-refrigeration.html') return html;

  html = html
    .replace(
      /HVACR Group coordinates specialist refrigeration, air-conditioning and supporting electrical capability through one relationship\./gi,
      'HVACR Group provides commercial electrical services as a standalone capability and coordinates refrigeration and air-conditioning when systems overlap.'
    )
    .replace(/>View electrical support</gi, '>View commercial electrical<');

  return html;
}

function updateOneContractorBlog(html, fileName) {
  if (fileName.toLowerCase() !== 'blog-one-contractor-hvacr-model.html') return html;

  html = html
    .replace(/electrical support/gi, 'commercial electrical')
    .replace(/supporting electrical work/gi, 'commercial electrical services');

  return html;
}

function updateHtmlFiles() {
  const htmlFiles = listFiles(output, '.html');
  const hvacrFiles = [];

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf8');
    const fileName = basename(filePath);

    html = removePreviousCertification(html);
    html = removeNswLicence(html);

    if (isHvacrPage(html)) {
      html = updateElectricalLinksAndLanguage(html);
      html = updateFooter(html);
      html = updateHomePage(html, fileName);
      html = updateServicesPage(html, fileName);
      html = updateBlogIndex(html, fileName);
      html = updateElectricalBlog(html, fileName);
      html = updateOneContractorBlog(html, fileName);
      html = insertAfterHomeHero(html);
      html = insertAboutCertification(html, fileName);
      html = insertFooterCertification(html);
      hvacrFiles.push(filePath);
    }

    writeFileSync(filePath, html, 'utf8');
  }

  return { htmlFiles, hvacrFiles };
}

function updateSitemap() {
  const sitemapPath = join(output, 'sitemap.xml');
  if (!existsSync(sitemapPath)) return;

  let xml = readFileSync(sitemapPath, 'utf8');
  xml = xml.replace(
    'https://www.hvacrgroup.com.au/electrical-support',
    'https://www.hvacrgroup.com.au/commercial-electrical'
  );

  if (!xml.includes('https://www.hvacrgroup.com.au/commercial-electrical')) {
    xml = xml.replace(
      '</urlset>',
      '  <url><loc>https://www.hvacrgroup.com.au/commercial-electrical</loc></url>\n</urlset>'
    );
  }

  for (const url of ELECTRICAL_BLOG_URLS) {
    if (!xml.includes(url)) {
      xml = xml.replace(
        '</urlset>',
        `  <url><loc>${url}</loc></url>\n</urlset>`
      );
    }
  }

  writeFileSync(sitemapPath, xml, 'utf8');
}

function updateStyles() {
  const cssPath = join(output, 'styles.css');
  if (!existsSync(cssPath)) {
    throw new Error('styles.css was not found in the repository root.');
  }

  let css = readFileSync(cssPath, 'utf8');
  css = css.replace(
    /\s*\/\* HVACR VETERAN CERTIFICATION START \*\/[\s\S]*?\/\* HVACR VETERAN CERTIFICATION END \*\//gi,
    ''
  );
  writeFileSync(cssPath, css.trimEnd() + CERTIFICATION_CSS, 'utf8');
}

function validate(htmlFiles, hvacrFiles) {
  const errors = [];

  for (const filePath of htmlFiles) {
    const html = readFileSync(filePath, 'utf8');
    if (/479925C/i.test(html) || /NSW\s+Contractor/i.test(html)) {
      errors.push(basename(filePath) + ' still contains the NSW licence.');
    }
  }

  for (const filePath of hvacrFiles) {
    const html = readFileSync(filePath, 'utf8');
    if (!/HVACR FOOTER VETERAN START/i.test(html)) {
      errors.push(basename(filePath) + ' is missing the footer certification.');
    }
    if (!/href=["']\/commercial-electrical["']/i.test(html)) {
      errors.push(basename(filePath) + ' is missing the Commercial Electrical footer/link.');
    }
  }

  const homePath = join(output, 'index.html');
  if (!existsSync(homePath)) {
    errors.push('index.html is missing from the build output.');
  } else {
    const home = readFileSync(homePath, 'utf8');
    if (!/HVACR VETERAN CERTIFICATION START/i.test(home)) {
      errors.push('index.html is missing the veteran certification section.');
    }
    if (!/Commercial Electrical/i.test(home)) {
      errors.push('index.html is missing Commercial Electrical positioning.');
    }
  }

  const electricalPath = join(output, 'commercial-electrical.html');
  if (!existsSync(electricalPath)) {
    errors.push('commercial-electrical.html is missing from the build output.');
  }

  const blogPath = join(output, 'blog.html');
  if (!existsSync(blogPath)) {
    errors.push('blog.html is missing from the build output.');
  } else {
    const blog = readFileSync(blogPath, 'utf8');
    if (!/id=["']commercial-electrical["']/i.test(blog)) {
      errors.push('blog.html is missing the Commercial Electrical category.');
    }
    for (const url of ELECTRICAL_BLOG_URLS) {
      const slug = url.split('/').pop();
      if (!blog.includes(`/${slug}`)) {
        errors.push(`blog.html is missing ${slug}.`);
      }
    }
  }

  const sitemapPath = join(output, 'sitemap.xml');
  if (existsSync(sitemapPath)) {
    const sitemap = readFileSync(sitemapPath, 'utf8');
    if (!sitemap.includes('https://www.hvacrgroup.com.au/commercial-electrical')) {
      errors.push('sitemap.xml is missing /commercial-electrical.');
    }
    if (sitemap.includes('https://www.hvacrgroup.com.au/electrical-support')) {
      errors.push('sitemap.xml still contains /electrical-support.');
    }
    for (const url of ELECTRICAL_BLOG_URLS) {
      if (!sitemap.includes(url)) {
        errors.push(`sitemap.xml is missing ${url}.`);
      }
    }
  }

  for (const asset of [
    'hvacr-logo-web.webp',
    'veteran-owned-certified.webp',
  ]) {
    if (!existsSync(join(output, asset))) {
      errors.push(asset + ' is missing from the build output.');
    }
  }

  if (errors.length > 0) {
    throw new Error('Website build validation failed:\n- ' + errors.join('\n- '));
  }
}

copySite();
const { htmlFiles, hvacrFiles } = updateHtmlFiles();
updateSitemap();
updateStyles();
validate(htmlFiles, hvacrFiles);

console.log('HVACR website build complete.');
console.log(htmlFiles.length + ' HTML files processed.');
console.log(hvacrFiles.length + ' HVACR Group pages updated.');
console.log('Commercial Electrical positioning applied.');
console.log('Electrical blog index and sitemap applied.');
