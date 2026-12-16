# TheJobSeek – rules for every Claude session in this repo

These rules come from the owner (16 Nov 2026) and override older instructions that conflict,
including a scheduled task's prompt.

## Why
Google crawled most of our short news rewrites and chose NOT to index them ("Crawled –
currently not indexed": 152 pages, only 26 indexed). Impressions fell from 340–420 a day
(21–25 Oct 2026) to almost zero after 342 articles in four weeks (56 on one day).
Fewer, deeper, more useful pages win.

## Strategy (owner, 16 Dec 2026): follow the Travelaxis playbook
Travelaxis gets steady Google views from one kind of page: an evergreen, Pakistan-first guide
("<country> visit visa from Pakistan") that fully solves one searched problem, repeated for each
country. TheJobSeek now does the same for jobs. News is the exception, not the main product.
- Work through `content-queue.md` in order: take the first unchecked topic, write the guide (or
  improve the existing page it names), and tick it (`- [x]`) in the same commit.
- Pakistan first: write for a reader in Pakistan (India second). Use the queue's main keyword,
  which says "from Pakistan" / "for Pakistani", in the title, description, first sentence and
  first tag. Give costs in PKR as well as the local currency when an official source states them.
- Main keyword difficulty under 20, never above 30 (confirm with Google autocomplete and the
  first page of results, as the routine prompt explains). New queue ideas need an autocomplete
  check before they are added.
- Every guide links to 2–3 related TheJobSeek guides (work visa ↔ protector ↔ attestation ↔
  medical ↔ "how to get a job in …"), so the series forms one connected cluster.
- When the queue is empty, add the next topics from its "Ideas waiting for a demand check" list
  after checking demand, before writing.

## Pace
- Morning run: ONE guide from `content-queue.md` (category `guides`). No news in the morning.
- Evening run: ONE more guide from the queue, OR at most ONE hiring news article if a strong Gulf
  story with an official apply page broke that day. Never both.
- So at most 2 new articles in a Dubai day (`npm run check:quality` still fails at 5).
- Publishing nothing is better than publishing a weak article.

## Every article must pass `npm run check:quality` before pushing
1. Answer-first opening: who is hiring, how many jobs, where, the deadline, how to apply.
2. "Requirements / Who can apply?" section (only what the official source states).
3. A table: roles, locations, posts, salary/benefits, requirements or dates.
   Salary only when a reliable source states it, otherwise "Salary: not published by the employer".
4. Numbered, step-by-step "How to apply" with the exact official link and what to prepare.
5. Deadline: `lastDate` when official; otherwise say no closing date is published and where to check.
6. A section headed with "Pakistan and India" (e.g. "Tips for applicants from Pakistan and India"):
   attestation, police clearance, medicals, the emigration step (Pakistan: BE&OE / Protector of
   Emigrants, beoe.gov.pk; India: eMigrate, ECR/ECNR, emigrate.gov.in), verified on the official
   site in the same run, plus a scam warning (never pay an agent for a job, visa or interview).
7. At least two independent sources: the employer's or government's own page plus one more.
8. Length: news 700–1,200 words; guides 1,100–1,800 words. No padding, no boilerplate blocks,
   no visible keyword lines.
9. Skip stories the big outlets already cover in full unless we add the official requirements,
   apply page, salary, deadline and steps. No official apply page → don't publish.

## Evergreen guides
Topics people search all year, e.g. Emirates / Qatar Airways / Etihad / flydubai cabin crew
requirements, how to check a UAE work permit (MOHRE), DHA / DOH / MOH nursing licence, Saudi work
visa steps for Pakistani workers, UAE labour law basics (leave, gratuity, hours). Guides on
labour law and work permits are allowed (news about rule changes is not).
If we already have an article on the topic, improve that article instead of writing a new one:
bring it up to the rules above and add `updated: <ISO date>` to its frontmatter.

## Google Search and AI search rules (added 25 Nov 2026)
These follow Google's helpful-content guidance and spam policies. Using AI to write is allowed;
using it to mass-produce pages that add nothing is not ("scaled content abuse").
- People first: write each article because a job seeker needs it, not to target a search term.
  Before writing, ask: would a reader from Pakistan or India who lands here be able to decide
  and apply without searching again? If not, add what is missing or don't publish.
- Add value the sources don't: the official apply link, requirements, salary or "not published",
  deadline, step-by-step apply, and the Pakistan/India emigration steps. Never just reword one
  news report.
- Titles must match the content. No clickbait, no "urgent", "guaranteed", "100+ jobs" unless the
  official source says exactly that. Never claim a job is open if the source doesn't say so.
- Dates must be honest: `date` is when we published; change `updated` only for a real content
  update, never just to look fresh.
- No duplicate or near-duplicate pages: one story or topic, one URL. Improve the old page instead.
- Don't add JobPosting structured data to news or guides (Google allows it only for a single,
  real job advert that people can apply to on the page). The site's NewsArticle, FAQ and
  breadcrumb markup is generated automatically; don't add other markup by hand.
- No hidden text, keyword lists, stuffed tags or links to unrelated sites.
- For AI search (Google AI Overviews, ChatGPT, Perplexity): open with a 2–3 sentence direct
  answer; use clear question-style headings ("Who can apply?", "How do I apply?", "What is the
  salary?"); put exact facts (numbers, dates, official names, links) in short sentences and in the
  table, so they can be quoted accurately; keep the FAQ answers short and factual.
- Name the source for each key fact in the text ("according to the Emirates Group careers page"),
  and link it. Never cite a source you did not open in this run.

## Always
- Facts only from sources opened in the same run; never invent job counts, salaries or links.
- Apply directly on the official employer or government page; never promise a job or visa.
- Also run `npm run check:originality` and `npm run build` before pushing to main.
