import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderCloudflareRedirects } from '../src/lib/redirects/cloudflareRedirects';

const distDir = resolve(process.cwd(), 'dist');
mkdirSync(distDir, { recursive: true });
const content = renderCloudflareRedirects();
writeFileSync(resolve(distDir, '_redirects'), content, 'utf8');
const ruleCount = content.split('\n').filter((line) => line && !line.startsWith('#')).length;
console.log(`[generate-redirects] Wrote ${ruleCount} Cloudflare Pages redirect rules → dist/_redirects`);
