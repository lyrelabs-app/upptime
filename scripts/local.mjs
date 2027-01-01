// scripts/local.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const ports = {ywebrtc: 8082, ywebsocket: 8085, proxy: 8083, texlive2026: 8084};
const sites = (await Promise.all(['core', 'texlyre'].map(async app =>
    JSON.parse(await readFile('apps/' + app + '/sites.json', 'utf8'))))).flat();
for (const [slug, fallback] of Object.entries(ports)) {
    if (slug === 'texlive2026' && !process.argv.includes('--texlyre')) continue;
    const site = sites.find(entry => entry.slug === slug);
    const port = process.env[slug.toUpperCase() + '_PORT'] || fallback;
    const url = 'http://127.0.0.1:' + port + site.path;
    const response = await fetch(url, {method: site.method, signal: AbortSignal.timeout(site.maxResponseTime ?? 5000)});
    assert(response.ok, url);
    if (site.method === 'HEAD') assert(+response.headers.get('content-length') > 0);
    else assert.deepEqual(await response.json(), {service: slug, status:'ok'});
    console.log(slug, response.status);
}
