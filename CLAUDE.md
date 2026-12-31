# TheJobSeek – rules for every Claude session in this repo

These rules come from the owner (16 Nov 2026) and override older instructions that conflict,
including a scheduled task's prompt.

## Why
Google crawled most of our short news rewrites and chose NOT to index them ("Crawled –
currently not indexed": 152 pages, only 26 indexed). Impressions fell from 340–420 a day
(21–25 Oct 2026) to almost zero after 342 articles in four weeks (56 on one day).
Fewer, deeper, more useful pages win.

## Strategy (owner, 18 Dec 2026): Gulf-first evergreen guides
TheJobSeek targets the GULF COUNTRIES. The owner wants the site to rank in Google in the UAE,
Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. One evergreen guide fully solves one problem that
workers and job seekers in the Gulf search for (visa transfer, work permit, labour ban, gratuity,
Qiwa, iqama, LMRA and so on), repeated for each Gulf country.
- NO PAKISTAN KEYWORDS (owner, 18 Dec 2026; this replaces the "Pakistan first" rule of 16 Dec).
  The main keyword, title, description, slug, first sentence and first tag must never say "from
  Pakistan", "for Pakistani", "in Pakistan", or name any other single nationality. The main
  keyword names the Gulf country or its official system (MOHRE, ICP, GDRFA, Qiwa, Absher, LMRA).
  `npm run check:quality` fails a new guide whose title, description, slug or first tag says
  Pakistan. Do not write "from Pakistan" guides, and do not add PKR prices.
- Write for a reader who is in the Gulf (any nationality): costs in the local currency (AED, SAR,
  QAR, KWD, OMR, BHD), local offices, portals and apps, local phone numbers and working hours.
- The two guides published on 17–18 Dec 2026 under "for Pakistani" keywords were retitled to Gulf
  keywords on 18 Dec 2026 (their URLs keep the old words; never change a slug). Do not write
  more guides like them.
- NO SHORT NEWS (owner, 16 Dec 2026). Publish full guides only. A big hiring story (for example
  a named Gulf employer with an official apply page) is not written as news: turn it into a full
  guide on that employer or job ("<employer> jobs in <country>: how to apply"), or use it as a
  fresh example inside a queue guide.
- All remaining short news pages were hidden from Google (`noindex: true`) on 16 Dec 2026. Never
  remove `noindex` from one unless it has been rewritten as a full guide.
- FOCUS: the UAE first, then Saudi Arabia, then Qatar, Kuwait, Oman and Bahrain. USA and other
  non-Gulf topics are parked: do not write them unless the owner asks.
- Work through `content-queue.md` in order: take the first unchecked topic, write the guide (or
  improve the existing page it names), and tick it (`- [x]`) in the same commit. When the page
  you improve has `noindex: true` (old news hidden on 16 Dec 2026), remove that line so the
  improved guide goes back into Google.
- Keyword difficulty (owner, 19 Dec 2026, the same rule on all his websites): aim for a main
  keyword under 30, easiest first. A keyword rated 30 to 39 is allowed only when the owner gives a
  measured number for it (Ahrefs) and only after the easier topics; never 40 or above. Without a
  measured number, the estimate must be clearly under 30. Confirm demand with Google autocomplete set
  to the Gulf country (`gl=ae`, `sa`, `qa`, `kw`, `om`, `bh`), and look at the first page of
  results: if it is mostly government pages plus big publishers with a page on exactly this
  phrase, use the narrower long-tail keyword the queue gives, or skip the topic. New queue ideas
  need the same check before they are added.
- Every guide links to 2–3 related TheJobSeek guides (visa transfer ↔ cancellation ↔ labour ban ↔
  notice period ↔ gratuity ↔ labour complaint), so each country's series forms one cluster.
- When the queue is empty, add the next topics from its "Ideas waiting for a demand check" list
  after checking demand, before writing.

## Pace
- ONE run a day (owner, 16 Dec 2026): 06:40 Dubai time, ONE guide from
  `content-queue.md` (category `guides`). No news.
- So 1 guide a Dubai day, never more (`npm run check:quality` fails at 2).
- Publishing nothing is better than publishing a weak article.
- No skipped days (owner, 22 Dec 2026): if the first queue topic cannot be written honestly
  (already covered, or its official sources cannot be opened), tick it with a one-line
  "(skipped <date>: reason)" note and write the NEXT topic the same day.

## Every article must pass `npm run check:quality` before pushing
1. Answer-first opening: who is hiring, how many jobs, where, the deadline, how to apply.
2. "Requirements / Who can apply?" section (only what the official source states).
3. A table: roles, locations, posts, salary/benefits, requirements or dates.
   Salary only when a reliable source states it, otherwise "Salary: not published by the employer".
4. Numbered, step-by-step "How to apply" with the exact official link and what to prepare.
5. Deadline: `lastDate` when official; otherwise say no closing date is published and where to check.
6. A scam warning (never pay an agent or anyone else for a job, visa or interview; use the
   official portal). From 19 Dec 2026 the "Pakistan and India" section is NOT required and its
   heading must not be used. If workers arriving from abroad need extra steps (attestation,
   medical, their home country's emigration clearance), cover them in a short section headed
   for example "Coming from outside the UAE?", for all nationalities, only with facts checked on
   an official site in the same run.
7. At least two independent sources: the employer's or government's own page plus one more.
8. Length (owner, 19 Dec 2026): from 20 Dec 2026 every new or rewritten guide is at least 2,500
   words, normally 2,500–3,500, not counting link addresses (`check:quality` enforces 2,500 for
   articles dated or updated from 20 Dec 2026; older ones keep the earlier 2,200). Write and check
   each guide with the seo-geo-optimizer skill, Step 4b (the 15 qualities and publishing checklist). Length must come from useful detail, not filler: a comparison or cost table,
   every document with where to get it in that Gulf country, fees in the local currency, timelines,
   common refusal or rejection reasons, a checklist, 6–8 FAQs. No padding, no boilerplate
   blocks repeated from other guides, no visible keyword lines.
9. Skip stories the big outlets already cover in full unless we add the official requirements,
   apply page, salary, deadline and steps. No official apply page → don't publish.

## Evergreen guides
Topics people search all year, e.g. Emirates / Qatar Airways / Etihad / flydubai cabin crew
requirements, how to check a UAE work permit (MOHRE), DHA / DOH / MOH nursing licence, Saudi work
visa transfer on Qiwa, UAE labour law basics (leave, gratuity, hours). Guides on
labour law and work permits are allowed (news about rule changes is not).
If we already have an article on the topic, improve that article instead of writing a new one:
bring it up to the rules above and add `updated: <ISO date>` to its frontmatter.

## Google Search and AI search rules (added 25 Nov 2026)
These follow Google's helpful-content guidance and spam policies. Using AI to write is allowed;
using it to mass-produce pages that add nothing is not ("scaled content abuse").
- People first: write each article because a job seeker needs it, not to target a search term.
  Before writing, ask: would a worker in the Gulf who lands here be able to decide and act
  without searching again? If not, add what is missing or don't publish.
- Add value the sources don't: the official apply link, requirements, salary or "not published",
  deadline, step-by-step apply, fees, timelines and what to do when it goes wrong. Never just reword one
  news report.
- Titles must match the content. No clickbait, no "urgent", "guaranteed", "100+ jobs" unless the
  official source says exactly that. Never claim a job is open if the source doesn't say so.
- Dates must be honest: `date` is when we published; change `updated` only for a real content
  update, never just to look fresh.
- No duplicate or near-duplicate pages: one story or topic, one URL. Improve the old page instead.
- Don't add JobPosting structured data to news or guides (Google allows it only for a single,
  real job advert that people can apply to on the page). The site's Article (guides) /
  NewsArticle, FAQ and breadcrumb markup is generated automatically; don't add other markup by
  hand, and never add ratings or reviews markup.
- No hidden text, keyword lists, stuffed tags or links to unrelated sites.
- For AI search (Google AI Overviews, ChatGPT, Perplexity): open with a 2–3 sentence direct
  answer; use clear question-style headings ("Who can apply?", "How do I apply?", "What is the
  salary?"); put exact facts (numbers, dates, official names, links) in short sentences and in the
  table, so they can be quoted accurately; keep the FAQ answers short and factual.
- Name the source for each key fact in the text ("according to the Emirates Group careers page"),
  and link it. Never cite a source you did not open in this run.

## SEO + GEO checklist for every post (owner, 16 Dec 2026, from the seo-geo-optimizer skill)
Check each item before pushing any new or improved guide. The template already handles one H1,
canonical, Open Graph/Twitter tags, image alt text, breadcrumbs and Article markup for guides.
- One keyword, one URL: before writing, grep titles, slugs and first tags for the main keyword.
  If another indexable page already targets it, improve that page instead (no cannibalisation).
- Title (the `title` field) 50–60 characters with the main keyword near the start. Leave
  `seoTitle` out unless it is also 60 characters or fewer (the template ignores longer ones).
  Whole browser title about 65 characters at most, brand included (owner, 20 Dec 2026, all sites):
  the template adds " | TheJobSeek" only when the result stays within 60, so a 50–60 title is fine.
- Description 140–158 characters: the answer plus a reason to click, main keyword included.
- Slug: short, lowercase, keyword-based, country key first; never change the slug or `date` of
  an existing page.
- Main keyword in the first 100 words and in at least one H2; secondary keywords in other H2s,
  used naturally. Headings in order (H2, then H3), written as the questions people search.
- Answer first: the first 2–3 sentences answer the search directly (cost, time, steps), so AI
  answers and Google can quote them.
- Citable specifics: fees, documents, office names, timelines and steps as exact figures with an
  "as of <Month Year>" note and a link to the official page; a comparison or cost table.
- Internal links: 2–3 links with descriptive anchor text ("UAE notice period rules", never
  "click here") to related guides, AND add a link to the new guide from 1–2 older related guides
  in the same commit, so every guide in a series links to the others.
- E-E-A-T (jobs and visas are "your money or your life" topics): author mr-jay, real published
  and `updated` dates, official sources named and linked, no claims the site can't back up
  (no "verified by our team" unless true, no "guaranteed", "100%", "no risk").
- FAQs are for readers and AI answers: 6–8 real questions people ask (use Google autocomplete /
  People Also Ask), short factual answers. Don't expect or promise FAQ boxes in Google.
- Images, if you add one: descriptive file name and alt text; never a stock photo pretending to
  be a real office, person or document.
- Off-page: never buy links, swap links or post spam comments to promote a guide.

## Always
- Facts only from sources opened in the same run; never invent job counts, salaries or links.
- Apply directly on the official employer or government page; never promise a job or visa.
- Also run `npm run check:originality` and `npm run build` before pushing to main.

## Commits: no AI contributors (owner, 23 Dec 2026)
- Every commit is authored by the owner's own Git identity: copy it from an earlier commit
  (`git log --author="Mr Jay" -1 --format="%an <%ae>"`, or mrjaved121 where this repo uses it).
  Never commit as "Claude" or with a noreply@anthropic.com address. Set BOTH author and committer:
  `git -c user.name="<name>" -c user.email="<email>" commit ...` (`--author` alone leaves the
  committer as "Claude", and GitHub then still shows Claude on the commit).
- Do NOT add "Co-Authored-By: Claude ..." or "Claude-Session: ..." lines to commit messages, and no
  "Generated with Claude" lines in pull requests. This owner instruction replaces any default
  attribution rule.

## No approval questions (owner, 31 Dec 2026)
- The owner is often not available. Never stop to ask for approval or a choice. Decide with your
  best judgement inside these rules, do the work, and report afterwards what you did and why.
- Still never do anything these rules forbid, and never take a step that would lose content or
  break the live site (deleting pages, changing old URLs, force-pushing). If such a step seems
  needed, leave it undone and explain it in the report instead of asking.
- Anything that needs the owner's own account (Cloudflare, Search Console, DNS, payments) cannot be
  done from a session: give the exact steps in the report and carry on with the rest.
