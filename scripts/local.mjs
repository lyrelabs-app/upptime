// scripts/local.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';

const ports = {ywebrtc: 8082, ywebsocket: 8085, proxy: 8083, texlive2026: 8084};
const {sites} = parse(await readFile('.upptimerc.yml', 'utf8'));
for (const [slug, fallback] of Object.entries(ports)) {
    if (slug === 'texlive2026' && !process.argv.includes('--texlyre')) continue;
    const site = sites.find(entry => entry.slug === slug);
    const port = process.env[slug.toUpperCase() + '_PORT'] || fallback;
    const url = 'http://127.0.0.1:' + port + new URL(site.url).pathname;
    const response = await fetch(url, {method: site.method, signal: AbortSignal.timeout(site.maxResponseTime)});
    assert(site.expectedStatusCodes.includes(response.status), url);
    if (site.method === 'HEAD') assert(+response.headers.get('content-length') > 0);
    else assert.deepEqual(await response.json(), {service: slug, status:'ok'});
    console.log(slug, response.status);
}
