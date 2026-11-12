#!/usr/bin/env node
// Ping IndexNow (Bing, Yandex, Seznam, Naver; Bing feeds ChatGPT search and Copilot) with every URL
// in the live sitemap. Free, no account. Key file lives at /<key>.txt in public/.
// Usage: node scripts/indexnow.mjs            (all sitemap URLs)
//        node scripts/indexnow.mjs URL [URL]  (just these)
import { readdirSync } from 'node:fs';

const HOST = 'www.scopease.xyz';
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('IndexNow key file missing in public/');
const key = keyFile.replace('.txt', '');

let urlList = process.argv.slice(2);
if (urlList.length === 0) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  urlList.push(`https://${HOST}/llms.txt`, `https://${HOST}/llms-full.txt`);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, HTTP ${res.status} ${res.statusText}`);
const text = await res.text();
if (text) console.log(text);
if (res.status >= 300) process.exit(1);
