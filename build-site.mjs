import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { basename, join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');

const excludedRootEntries = new Set([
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
]);

const veteranSection = `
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

const footerCertification = `
<!-- HVACR FOOTER VETERAN START -->
<div class="footer-veteran">
  <img src="/veteran-owned-certified.webp" alt="Veteran Owned Business Certified">
  <div><strong>VETERAN-OWNED</strong><span>BUSINESS CERTIFIED</span></div>
</div>
<!-- HVACR FOOTER VETERAN END -->`;

const aboutCertificationCard = `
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

const veteranCss = `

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

function copySourceToOutput() {
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (excludedRootEntries.has(entry.name)) continue;
    const sourcePath = join(root, entry.name);
    const outputPath = join(output, entry.name);
    cpSync(sourcePath, outputPath, { recursive: true });
  }
}

function walkFiles(directory, extension, found = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) walkFiles(fullPath, extension, found);
    else if (entry.name.toLowerCase().endsWith(extension)) found.push(fullPath);
  }
  return found;
}

function removeNswLicenceReferences(html) {
  // Remove credential cards containing the former NSW contractor licence.
  html = html.replace(/<div\s+class=["'][^"']*service-card[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, (block) =>
    /479925C|NSW\s+Contractor|NEW\s+SOUTH\s+WALES[\s\S]{0,160}(?:licen[cs]e|contractor)/i.test(block) ? '' : block
  );

  // Remove standalone footer/list/paragraph references.
  html = html.replace(/<(span|p|li)\b[^>]*>[\s\S]*?<\/\1>/gi, (block) =>
    /479925C|NSW\s+Contractor(?:\s+licen[cs]e)?/i.test(block) ? '' : block
  );

  // Clean any remaining inline wording without deleting unrelated NSW content.
  html = html.replace(/\s*(?:New\s+South\s+Wales|NSW)\s+(?:Contractor\s+)?licen[cs]e\s*(?:<strong>)?479925C(?:<\/strong>)?\.?/gi, '');
  html = html.replace(/\s*NSW\s+Contractor\s+479925C\.?/gi, '');
  html = html.replace(/\s*479925C\s*/gi, '');

  return html;
}

function stripPreviousInjection(html) {
  return html
    .replace(/\s*<!-- HVACR VETERAN CERTIFICATION START -->[\s\S]*?<!-- HVACR VETERAN CERTIFICATION END -->/gi, '')
    .replace(/\s*<!-- HVACR FOOTER VETERAN START -->[\s\S]*?<!-- HVACR FOOTER VETERAN END -->/gi, '')
    .replace(/\s*<!-- HVACR ABOUT VETERAN START -->[\s\S]*?<!-- HVACR ABOUT VETERAN END -->/gi, '');
}

function addHomepageCertification(html) {
  if (!/class=["']home-hero["']/i.test(html)) return html;
  return html.replace(
    /(<section\s+class=["']home-hero["'][^>]*>[\s\S]*?<\/section>)/i,
    `$1\n${veteranSection}`
  );
}

function addAboutCertification(html, fileName) {
  if (fileName.toLowerCase() !== 'about.html') return html;
  if (!/OUR LICENCES &amp; CREDENTIALS|OUR LICENCES & CREDENTIALS/i.test(html)) return html;

  return html.replace(
    /(<div\s+class=["']card-grid["'][^>]*>)([\s\S]*?)(<\/div>\s*<\/div>\s*<\/section>)/i,
    `$1$2${aboutCertificationCard}$3`
  );
}

function addFooterCertification(html) {
  return html.replace(
    /(<div>\s*<img\s+class=["']footer-logo["'][\s\S]*?<p>[\s\S]*?<\/p>)(\s*<\/div>)/i,
    `$1${footerCertification}$2`
  );
}

function processHtmlFiles() {
  const htmlFiles = walkFiles(output, '.html');

  for (const filePath of htmlFiles) {
    let html = readFileSync(filePath, 'utf8');
    html = stripPreviousInjection(html);
    html = removeNswLicenceReferences(html);
    html = addHomepageCertification(html);
    html = addAboutCertification(html, basename(filePath));
    html = addFooterCertification(html);
    writeFileSync(filePath, html);
  }

  return htmlFiles;
}

function appendCertificationCss() {
  const cssPath = join(output, 'styles.css');
  if (!existsSync(cssPath)) throw new Error('styles.css was not found in the repository root.');
  let css = readFileSync(cssPath, 'utf8');
  css = css.replace(/\s*\/\* HVACR VETERAN CERTIFICATION START \*\/[\s\S]*?\/\* HVACR VETERAN CERTIFICATION END \*\//gi, '');
  writeFileSync(cssPath, `${css.trimEnd()}${veteranCss}`);
}

function validate(htmlFiles) {
  const errors = [];
  const forbiddenPatterns = [
    /479925C/i,
    /NSW\s+Contractor/i,
    /NEW\s+SOUTH\s+WALES[\s\S]{0,160}(?:licen[cs]e|contractor)/i,
  ];

  for (const filePath of htmlFiles) {
    const html = readFileSync(filePath, 'utf8');
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(html)) errors.push(`${basename(filePath)} still contains ${pattern}`);
    }
    if (!/HVACR FOOTER VETERAN START/i.test(html)) {
      errors.push(`${basename(filePath)} is missing the footer certification block.`);
    }
  }

  const indexPath = join(output, 'index.html');
  if (!existsSync(indexPath) || !/HVACR VETERAN CERTIFICATION START/i.test(readFileSync(indexPath, 'utf8'))) {
    errors.push('index.html is missing the homepage certification section.');
  }

  for (const requiredAsset of ['hvacr-logo-web.webp', 'veteran-owned-certified.webp']) {
    if (!existsSync(join(output, requiredAsset))) errors.push(`${requiredAsset} is missing from the build output.`);
  }

  if (errors.length) throw new Error(`Website build validation failed:\n- ${errors.join('\n- ')}`);
}

copySourceToOutput();
const htmlFiles = processHtmlFiles();
appendCertificationCss();
validate(htmlFiles);

console.log(`HVACR website build complete: ${htmlFiles.length} HTML files processed.`);
console.log('Completed: centred HVACR Group logo, NSW licence removal, veteran-owned certification design.');
