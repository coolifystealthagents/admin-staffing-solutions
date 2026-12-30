# Humanizer audit — ai-email-triage

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Before: publishing/humanizer/ai-email-triage.before.md
Final: content/blog/ai-email-triage.md

## Passes

1. humanize: Reviewed the full pre-edit draft section by section against the
   pinned brief and changed dense or formal phrasing into short, plain
   sentences. Preserved the exact outline headings, the required two FAQ
   questions and answer meaning, the internal executive administration link,
   the comparison table, and all first-party citations.
2. audit: Read every section again for AI tells, paragraph density, and long
   sentences. Found four paragraphs over the three-sentence audit limit:
   focus/priority, shared-inbox ownership, the limits paragraph, and a quoted
   "Thanks!" sentence that Intl.Segmenter split into two. Checked all claims
   against first-party vendor and Google help pages. Found Gmail Updates listed
   receipts, which the Gmail categories page does not list; it lists automated
   confirmations, notifications, statements, and reminders.
3. final_fix: Split the limits paragraph into two short paragraphs, joined the
   focus paragraph into one three-sentence paragraph, replaced the quoted
   "Thanks!" with plain wording, changed Gmail Updates to "confirmations and
   statements", changed the Gmail table row to the verified built-in wording,
   named the SaneBox Snack plan at $9.49 per month, changed the Gmail table
   row to the verified built-in wording, and removed the public price-check
   date sentence because the workflow requires verification dates to stay
   private. No verifiable fact, price, citation, link target or FAQ meaning was
   dropped or changed.

## Final metrics

Words 1797; sentences 181; average sentence length 9.93 words; estimated
Flesch-Kincaid grade 3.82; sentences over 25 words: 0. Rendered-paragraph check:
no body paragraph exceeds three sentences under Intl.Segmenter.

## Fact preservation

- Gmail: default tabs Primary, Social, Promotions, Updates, and Forums; users
  pick which show; moving a message helps Gmail learn preferences. Priority
  Inbox sections include Important and unread, Starred, and Everything else.
  Both match Google Gmail Help pages 186531 and 3094499 (accessed 2026-12-29).
- SaneBox: pricing page lists the Snack monthly plan at $9.49; SaneLater is the
  vendor's low-priority folder label. Matches sanebox.com/pricing.
- Shortwave: Business $30, Premier $45, Max $120 per seat per month. Matches
  shortwave.com/pricing.
- Missive: Starter $14, Productive $24, Business $36 per user per month billed
  yearly. Matches missiveapp.com/pricing.
- Front: Starter $25, Professional $65, Enterprise $105 per seat per month
  billed yearly, up to 10 seats on Starter; Copilot add-on $20 per seat per
  month on Starter and Professional. Matches front.com/pricing.
