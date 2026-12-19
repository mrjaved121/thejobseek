#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Quality gate for new articles (owner's instruction, 16 Nov 2026).
//
// Google crawled most of our short news rewrites and chose not to index them
// ("Crawled – currently not indexed"). From 16 Nov 2026 every published article must add
// something the big news sites don't: requirements, a step-by-step apply guide, a deadline,
// a table (salary / roles / dates) and tips for applicants from Pakistan and India.
// It also caps publishing at MAX_PER_DAY articles per Dubai calendar day.
//
// Usage: npm run check:quality          (checks articles dated on/after the cutoff)
//        npm run check:quality -- --all (report on every article, never fails)
// ─────────────────────────────────────────────────────────────────────────────
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DIR = path.join(process.cwd(), 'content', 'articles');
const CUTOFF = new Date('2026-11-16T00:00:00+04:00');
const MAX_PER_DAY = 5; // all articles (older days had news)
const MAX_GUIDES_FROM = new Date('2026-12-17T00:00:00+04:00'); // from 17 Dec 2026: one guide a day (owner)
const MIN_WORDS = { guides: 1100, default: 700 };
// From 16 Dec 2026 (midday) the site publishes full guides only, at least 2,200 words (owner's
// instruction). Applies to new articles and to old ones rewritten (`updated`) since then.
const LONG_FROM = new Date('2026-12-16T12:00:00+04:00');
const MIN_WORDS_LONG = { guides: 2200, default: 2200 };
// From 20 Dec 2026 (owner, 19 Dec 2026): every new or rewritten guide is at least 2,500 words.
const LONGER_FROM = new Date('2026-12-20T00:00:00+04:00');
const MIN_WORDS_LONGER = { guides: 2500, default: 2500 };
const isLonger = (data) => [data.date, data.updated].some((d) => d && new Date(d) >= LONGER_FROM);
// From 19 Dec 2026 (owner, 18 Dec 2026) the site targets the Gulf countries: no Pakistan keywords
// in the title, description, slug or first tag, and no "Pakistan and India" section is required.
const GULF_FROM = new Date('2026-12-19T00:00:00+04:00');
const isGulf = (data) => [data.date, data.updated].some((d) => d && new Date(d) >= GULF_FROM);
const isLong = (data) => [data.date, data.updated].some((d) => d && new Date(d) >= LONG_FROM);
const reportAll = process.argv.includes('--all');

const dubaiDay = (d) => new Date(d.getTime() + 4 * 3600e3).toISOString().slice(0, 10);
// Link addresses are not counted as words.
const words = (s) => (s.replace(/\]\([^)]*\)/g, '] ').replace(/https?:\/\/\S+/g, ' ').replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`|\-\[\]()]/g, ' ').match(/\b[\w'’]+\b/g) || []).length;

function checkArticle(file, data, body) {
  const problems = [];
  const headings = body.split('\n').filter((l) => /^#{2,4}\s/.test(l)).join('\n');
  const table = isLonger(data) ? MIN_WORDS_LONGER : isLong(data) ? MIN_WORDS_LONG : MIN_WORDS;
  const min = table[data.category] || table.default;
  const count = words(body);
  if (count < min) problems.push(`only ${count} words (minimum ${min} for ${data.category || 'news'})`);
  if (!/^\|.*\|\s*$/m.test(body) || !/^\|\s*:?-{3,}/m.test(body)) problems.push('no table (salary, roles, locations, requirements or dates)');
  if (!/requirement|who can apply|eligib|qualif/i.test(headings)) problems.push('no "Requirements / Who can apply" section');
  if (!/apply|step[- ]by[- ]step/i.test(headings) || !/^\s*\d+\.\s/m.test(body)) problems.push('no numbered step-by-step "How to apply" section');
  if (isGulf(data)) {
    const firstTag = Array.isArray(data.tags) ? String(data.tags[0] || '') : '';
    const seo = [data.title, data.seoTitle, data.description, firstTag].filter(Boolean).join(' ');
    const newPage = new Date(data.date) >= GULF_FROM;
    if (/pakistan/i.test(seo) || (newPage && /pakistan/i.test(file))) problems.push('Pakistan keyword in the title, description, slug or first tag (owner, 18 Dec 2026: target the Gulf countries, no Pakistan keywords)');
    if (!/scam|fraud|never pay|do not pay|don't pay/i.test(body)) problems.push('no scam warning (never pay an agent for a job, visa or interview)');
  } else if (!/pakistan/i.test(headings) || !/india/i.test(headings)) problems.push('no section with tips for applicants from Pakistan and India');
  if (!data.lastDate && !/closing date|deadline|last date|no (official )?closing date|rolling basis|open until/i.test(body)) problems.push('no deadline: set lastDate or say when applications close / that no closing date is published');
  const links = new Set([...(body.match(/https?:\/\/[^\s)"']+/g) || []), data.sourceUrl, data.applyUrl].filter(Boolean).map((u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } }));
  if (links.size < 2) problems.push('fewer than 2 independent sources (employer/government page + one more)');
  return problems;
}

// Internal article links must point to a published file: a link to a draft is a 404 on the live site.
function brokenLinks(body) {
  return [...body.matchAll(/\]\(\/([a-z-]+)\/([a-z0-9-]+)\/?(?:#[^)]*)?\)/g)]
    .filter(([, section]) => !['jobs', 'category', 'author'].includes(section))
    .filter(([, country, slug]) => {
      const file = path.join(DIR, `${slug}.md`);
      if (!fs.existsSync(file)) return true;
      const { data } = matter(fs.readFileSync(file, 'utf8'));
      return data.draft || data.country !== country;
    })
    .map(([, country, slug]) => `/${country}/${slug}/`);
}

const perDay = {};
let failed = 0;
let checked = 0;
for (const name of fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).sort()) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, name), 'utf8'));
  if (data.draft || data.noindex || !data.date) continue;
  for (const link of brokenLinks(content)) {
    failed += 1;
    console.log(`✗ ${name}\n    - broken internal link ${link} (missing page, draft or wrong country)`);
  }
  const date = new Date(data.date);
  const isNew = date >= CUTOFF || isLong(data);
  if (!isNew && !reportAll) continue;
  if (date >= CUTOFF) (perDay[dubaiDay(date)] ||= []).push(name);
  checked += 1;
  const problems = checkArticle(name, data, content);
  if (problems.length) {
    if (isNew) failed += 1;
    console.log(`${isNew ? '✗' : '·'} ${name}\n    - ${problems.join('\n    - ')}`);
  }
}
for (const [day, files] of Object.entries(perDay)) {
  const max = new Date(`${day}T00:00:00+04:00`) >= MAX_GUIDES_FROM ? 1 : MAX_PER_DAY;
  if (files.length > max) {
    failed += 1;
    console.log(`✗ ${day}: ${files.length} articles published (maximum ${max} a day). Hold the weakest ones as draft: true.`);
  }
}
console.log(`\nQuality check: ${checked} article(s) checked, ${failed} problem(s) in articles dated from ${dubaiDay(CUTOFF)}.`);
if (failed && !reportAll) process.exit(1);
