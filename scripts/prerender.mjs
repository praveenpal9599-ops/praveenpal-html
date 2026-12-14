import { createServer } from 'vite';
import { readFile, writeFile, mkdir, readdir, chmod } from 'node:fs/promises';
import path from 'node:path';
const server=await createServer({server:{middlewareMode:true},appType:'custom',configLoader:'runner'});
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
try {
  const {render,projects,roles,getMetadata,siteOrigin,cssImages,siteBase}=await server.ssrLoadModule('/src/entry-server.tsx');
  const routes=[...roles.map(r=>r.path),'/work','/experience','/about','/contact',...projects.map(p=>`/work/${p.slug}`)];
  const template=await readFile('dist/index.html','utf8');
  for(const route of [...routes,'/404']){
    const meta=getMetadata(route),body=(await render(route)).replaceAll('opacity:0','opacity:1');
    const head=`${meta.keywords?`<meta name="keywords" content="${escape(meta.keywords)}">`:''}<link rel="canonical" href="${escape(meta.canonical)}"><meta property="og:title" content="${escape(meta.title)}"><meta property="og:description" content="${escape(meta.description)}"><meta property="og:url" content="${escape(meta.canonical)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Praveen Pal"><meta property="og:image" content="${siteOrigin.replace(/\/$/,'')}${siteBase}images/praveen-pal.webp"><meta name="twitter:card" content="summary_large_image"><meta name="robots" content="${meta.noindex?'noindex,follow':'index,follow'}">`;
    const depth=route==='/'?0:route.split('/').length-1;
    // CSS background images: root page uses ./ (works from disk and server); sub-pages use / (server only).
    const cssVars=`<style>:root{${Object.entries(cssImages).map(([k,v])=>`${k}:url("${depth?siteBase+v.slice(1):'.'+v}")`).join(';')}}</style>`;
    // Sub-pages opened from disk hand off to the root index.html with a #/route, since only that copy uses relative paths.
    const fileRedirect=depth?`<script>if(location.protocol==='file:')location.replace('${'../'.repeat(depth)}index.html#${route}')</script>`:'';
    const pageTemplate=depth?template.replace('<head>','<head>'+fileRedirect).replaceAll('href="./',`href="${siteBase}`):template;
    const html=pageTemplate.replace(/<title>.*?<\/title>/,`<title>${escape(meta.title)}</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${escape(meta.description)}">`).replace('</head>',head+cssVars+'</head>').replace('<div id="root"></div>',`<div id="root">${depth?body:body.replaceAll(`src="${siteBase}`,'src="./').replaceAll(`as="image" href="${siteBase}`,'as="image" href="./')}</div>`);
    const dir=path.join('dist',route==='/'?'':route.slice(1));await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),html);
    if(route==='/404')await writeFile('dist/404.html',html);
  }
  // Sitemap: every prerendered page except standalone landing pages (still built and reachable, just not listed).
  const sitemapExclude=[];
  const lastmod=new Date().toISOString().slice(0,10);
  const sitemapMeta=route=>route==='/'?['weekly','1.0']:['/work','/experience','/about','/contact'].includes(route)?['monthly','0.9']:route.startsWith('/work/')?['monthly','0.7']:['/privacy','/terms','/cookies'].includes(route)?['yearly','0.3']:['monthly','0.6'];
  const sitemapUrls=routes.filter(r=>!sitemapExclude.includes(r)).map(route=>{const [changefreq,priority]=sitemapMeta(route);return `  <url>\n    <loc>${escape(siteOrigin.replace(/\/$/,'')+siteBase.replace(/\/$/,'')+route)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;});
  await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`);
  await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${siteOrigin.replace(/\/$/,'')}${siteBase}sitemap.xml\n`);
  await writeFile('dist/_redirects','/what-we-solve / 301\n/approach /about 301\n/services/* /work 301\n/case-studies /work 301\n/* /index.html 200\n');
  // Apache (bizhawkz.com): serve folder index pages, send old URLs to their new pages and unknown paths to the app.
  const b=siteBase;
  await writeFile('dist/.htaccess',`DirectoryIndex index.html
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase ${b}
RewriteRule ^what-we-solve/?$ ${b} [R=301,L]
RewriteRule ^approach/?$ ${b}about/ [R=301,L]
RewriteRule ^services(/.*)?$ ${b}work/ [R=301,L]
RewriteRule ^case-studies/?$ ${b}work/ [R=301,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . ${b}index.html [L]
</IfModule>
`);
  // Web servers (Apache) must be able to read every file: folders 755, files 644.
  // Without this, folders created with private permissions upload as 403 Forbidden.
  async function fixPermissions(dir){await chmod(dir,0o755);for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await fixPermissions(p);else await chmod(p,0o644);}}
  await fixPermissions('dist');
  console.log(`Base folder: ${siteBase}`);
  console.log(`Prerendered ${routes.length} routes and a 404 page. Sitemap and metadata generated.`);
} finally {await server.close();}
