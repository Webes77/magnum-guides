# CLAUDE.md

Read this before doing anything in this repo. It is the handover between
sessions. Update the "Where we are" and "Next" sections at the end of every
session that changes them.

## What this is

The Magnum AI members area. A static site on GitHub Pages, served from the
`main` branch at `https://webes77.github.io/magnum-guides/`. Clients get the
link. No login. Everything is public, so nothing client-specific ships here.

Since 17 Nov 2026 the same files are also served behind a real login at
`https://members.magnumai.com.au` (Netlify gate, Supabase logins). The
GitHub Pages address is still live until James says to switch it off.
Netlify deploys from `main` by itself on every push, so there is still one
place to work: this repo. Read
`MEMBERS-LOGIN.md` before touching `login/`, `netlify/`, `netlify.toml` or
`supabase/`, and never put a secret in this repo.

Owner: James Wheable, Magnum AI, Gold Coast. One-person AI consulting
business. He is the only author and the only presenter.

## Hard rules

These are absolute. Do not relitigate them.

1. No em dashes, anywhere. Use a comma, a full stop, or a middot for separators.
2. Never the word "solid".
3. Training content leads with the member's problem and what works in AI
   right now. The Talk-It-Out Technique, the Iceberg Model, Role Packs, The
   Field Manual and the 6 Lever Framework are tools in the kit. Each appears
   where it is the right tool for that lesson. None is the headline, the
   opener or the organising structure of a training pack, ad, offer or
   proposal, and none is presented as a timeless fundamental. The 6 Lever
   Framework belongs in content that teaches prompt building. The Field
   Manual is the sales method and is not taught in the members area. When
   the levers appear, the labels are Role, Context, Constraints, Tone,
   Format, Output. That order, those labels. Never renamed, reordered, or
   added to. Changed 4 Oct and again 5 Oct, on James's word: the levers are
   a prompting technique and they date as AI gets more intuitive, and the 4
   Oct version had only swapped one technique in the lead for four others.
4. Prices are always quoted plus GST.
5. No client material in the members area unless it is made generic enough to
   be an industry guide. Client names never ship.
6. Do not delete Fairmont material anywhere. Keep away from the Rebuild Relief
   and Broadbent client work except generic sales training.
7. Magnum is James plus occasional part-time help. Flag anything that needs a
   second full-timer, a contractor bench, agency scale, or operations that only
   work while someone is watching them daily. Changed 20 Sep, on James's word,
   when he brought on a part-time assistant at four to five hours a week and
   said the rule had to go because the business is going to grow. The rule's
   content never was headcount of exactly one; it was scale and permanent
   complexity, and that half stands.
8. Never change a URL after it has been sent to a client.
9. Never commit scope or pricing without James signing off. This means
   Magnum's own. A vendor's price that has changed gets updated.
10. Anything interface-heavy about Claude, Cowork, or Anthropic products is
    search-verified before it ships. Training knowledge is months behind.
    The primary docs (`support.claude.com`, `anthropic.com`) are blocked from
    the sandbox. WebSearch works. Say when a fact is third-party only.

    The verifying is the session's job, and after that the monthly fact
    check's. It is never James's. A fact that search cannot settle still
    ships: write it loosely enough to survive being slightly wrong, carry a
    visible line saying it is third-party or observed, and put a row in
    `notes/fact-register.md` so the routine works it. Do not hold a page, do
    not block a merge, and do not hand James a list of things to go and
    confirm in the product. He built the fact check routine on 13 Sep so
    that checking would stop being his work, so a session that sends the
    checking back to him has inverted the rule rather than followed it.
    Softened 15 Sep after exactly that happened on the Cowork guide: six
    lines were flagged for him and four of them were already A-grade from
    Anthropic's own current documentation. The one genuine gap was settled
    in one sentence from James's own memory. Ask him a question when only he
    holds the answer, and make it a question, not a task.
    No out-of-date information stays live. James, 30 Dec 2026: "We will not
    keep any out-of-date or old information." A session or routine that
    proves something stale fixes it in the same run: labels, menu paths,
    dated notices, old product names, facts inside prompts, vendor prices,
    whole pages. It does not log it, park it or ask him first. It reports
    what it did. Hard rules 8 and 9 still hold.
11. A prompt on a slide is never shrunk, condensed, cut or reflowed to make
    it fit. Prompt text holds a floor of 15 real pixels at any window size
    (14 for the points beside it); a small window scrolls the pane and
    shows "More below". If a prompt slide does not fit, the fix is fewer
    points beside it or a second slide, never a smaller prompt. Run
    `node tools/check-decks.js` against a local server before any deck
    change merges; it must print PASS. James asked for this on 6 Sep after
    a run where prompts had been compressed to fit.

## House style

Since 24 Sep, `brand/index.html` is the Magnum AI brand guidelines v2.0, which replaced the old House Style page.

`brand/index.html` is the visual spec. `brand/magnum-house-style/SKILL.md`
is the enforcement skill; `brand/house-style-block.md` is the paste-ready
version for other skills. Since 9 Sep: paper `#FBFBF9` (flat, no
texture), white `#FFFFFF` cards with a 2px ink border and no shadow, navy
`#1F2A37` for the masthead band, footers, figure plates and dark cards,
ink `#1E1B17`, coral `#EF4029` (since 14 Sep, was `#DE4A3C`) as the one
accent for display type, fills, borders and figures, deep coral `#C63A2A`
for any coral text under 18px, bright coral `#FF6F5E` for fills on navy and
badges only, coral tint `#FBE1D8` for tags, slate `#5B6B7A` for ticks and
figure detail, mute `#45433E` for notes and secondary lines (since 19 Nov,
was `#63615C`, and `#7A7A7A` before that), ghost coral `#F7BAB0` for the resting index number
on a section heading and nothing else, and `#A1524E` for the same number on a
navy ground (both since 15 Sep). The CSS token names did
not change: `--rust` holds coral, `--olive` holds slate.
Oswald for display, IBM Plex Sans for body, IBM Plex Mono for labels and
prompts. Since 19 Nov, on James's word ("it just feels like it's blending
into the page"): every line of text you read is ink `#1E1B17` at Plex Sans
weight 500. The `--body` and `--char` tokens still exist and both hold ink;
the old browns `#2B2823` and `#3A3630` and the old mute `#63615C` are retired
and `check_style.py` flags them. Contrast was never the fault (14:1); weight
400 at 14 to 15px and four near-black greys were. Retired: black and gold, and the beige and rust system (paper
`#EEE6D3`, rust `#B8452A`, olive `#6C7A3F`, grid texture, offset
shadows). Do not introduce a fourth typeface. Since 9 Sep (night) Fine-Tune and
the Buyer's Agents guide carry it too. The claim that nothing was left in an
older style was wrong twice and both are now closed: the Manus website manual
was still on the beige system, and all four Field Notes still carried the
retired offset shadow, both found and fixed on 15 Sep. Twelve share card
sources remain, deliberately, and are listed below.

## Where we are

Front page `index.html` was rebuilt on 4 Sep (afternoon) for navigation.
Masthead carries a one-line instruction and an anchor nav. Then a Start
Here strip (three numbered blocks, one per session), Your Sessions (the
three decks, Fine-Tune as a reference link beneath), Prompt Shelf (one
full-width card), This Week (latest Field Note beside the latest edition,
the edition filled by a live fetch from the `magnum-newsletter` repo with
the archive as fallback), then Tool Manuals and By Industry side by side.
Only the latest Field Note shows; the archive holds the rest. One page, no
URL changed.

The Prompt Shelf (`prompts/`) is a cumulative, undated page of copy-ready
prompt cards and recipe cards. It launched on 4 Sep seeded with the thirteen
deck prompts, verbatim, plus one recipe. Every card carries a levers strip
showing which of the six it pulls on. Cards live in the `S` array at the top
of the script in `prompts/index.html`; new cards go at the top of the array
under the section `From the Sunday Brief`.

Since 4 Sep (afternoon) the shelf is indexed for the client, not by source.
Two optional fields on each card: `type` (interview, instructions, rules,
review, writing, scheduled) and `when` (start, before-acting, setup, weekly,
monthly). The page groups cards by `when`, in that order, and a card with no
`when` lands in a last group headed New until James files it. A filter row
at the top narrows by When, Type, or one Lever, one chip per group. `sec`
stays on every card and shows as a small source label on the card; it is no
longer a heading. Every id and anchor is unchanged. The lists of types and
moments live next to `LEVERS` at the top of the script; a value not on a
list still renders and filters, and sorts last. The Sunday Brief routine
does not yet write `type` or `when`; that is James's change to make from the
routine's chat.

Since 4 Sep (night) the shelf opens as a vault: a chooser of the moments,
one tile each with a count, plus Everything. Cards stay hidden until a tile
is picked or any filter chip is set; "Choose a moment" in the filter row
returns to the chooser. A link to a card id still lands on the card with
its moment open (`openHash` in the script, on load and on hashchange). The
"How to use a card" box shows only once cards are showing. Built for a
shelf past a hundred cards: every card is rendered once and hidden by
state, nothing is re-rendered.

Since 6 Sep every card carries a `hook`, one line of outcome under the
title, under fourteen words, written to sell the card before it is read.
Two more optional fields: `rank` (1, 2 or 3) pins a card to the top of its
moment and shows a rust "Start with this" tag; James sets it, the routine
never does. Nine cards are ranked, three per moment for Starting a task,
Before you act and Setting up. `added` (YYYY-MM-DD) shows an olive "New"
tag for fourteen days. The sixteen library cards carry `added:'2026-09-04'`.
Two things were proposed and deferred on 6 Sep. The `topic` field shipped
on 13 Sep as `station` (see the Research station below). Pre-written Cowork
skill cards still wait until one paying client has run one for a month.

On 4 Sep (evening) the shelf grew from 14 cards to 30. Sixteen came from
James's own prompt library in Drive (the Five Role Prompts, four of the
fifty Role Packs, the Prompt Architect, the voice guide, the 20 per cent
cut, the reference-file builder, the three-part image prompt, and one
recipe), each rewritten for Claude against `notes/prompt-review-standards.md`
and carrying `sec:'Magnum AI library'`. The other forty-six Role Packs stay
off the shelf as a product. A primer, "The method in five lines", sits at
the top of the shelf and links to session one. `image` was added to the
type list. Two deck prompts were fixed in the deck and on the shelf
together: Cowork instructions ("Cowork does not read my chats") and The
file plan (its rules rewritten as positive rules with reasons).

The first live Sunday Brief branch landed on 6 Sep: `sunday-brief/2026-09-06`,
three cards, every field written, no rank. So the routine's repository
access works and item 4 of the old Next list is done. The branch was
reviewed against the bar and the standards; the review is
`notes/sunday-brief-reviews.md`, one entry per branch from now on. Verdict:
drop one (duplicates the deck's Your first skill), keep one as written,
keep one with a two-line rewrite. James approved and the two kept cards are
on the shelf (32 cards). The routine prompt gained a mechanical duplicate
test (same type, same when, same thing in hand), for James to paste into
the routine.

Also on 6 Sep James reported the newsletter links had gone from the front
page. The 4 Sep rebuild had cut This Week from a three-edition grid and
three Field Note cards down to one card each. The two cards stay, and under
them a two-column list now carries the three earlier Field Notes and the
three editions before the latest, the editions filled by the same live
fetch with the archive link as fallback. No URL changed.

On 6 Sep the weekly newsletter, This Week in AI, moved off Manus and onto
two Claude Code routines that live in the `magnum-newsletter` repo. Saturday
6am drafts an `edition.json`, checks it builds, puts the draft and two image
prompts in the Drive folder This Week in AI, and emails James. James makes
the two images and drops them in the dated subfolder. Sunday 4pm (retry
Monday 4pm) builds, validates and pushes. The builder, schema, prompts and
trigger ids are in that repo: `tools/build_edition.py`,
`tools/EDITION-SCHEMA.md`, `ROUTINE.md`. The members area front page picks
the new edition up through the fetch it already does. Nothing in this repo
changed for it. The newsletter is a separate product and keeps its own
look; do not restyle it to the members area.

The session ladder is complete at three. There is no session four. Decided
on 3 Sep. Session three closes by pointing at paid build work, not another
deck. On 9 Sep a fourth deck was added outside the ladder: `bots/`,
Chatbots, Agents and Bots, a reference deck like Fine-Tune. On the front page it is block 00,
Learn the words, at the front of the Start Here strip (now four blocks,
`.grid.four`), and a reference line under Your Sessions. It
came from a ChatGPT-written explainer James supplied, stress-tested and
rebuilt: the four-level ladder (brain, helper, agent, standing agent),
chatbot versus agent, automation versus agent, the parts of a bot, a
glossary, what is out there (Claude, ChatGPT agents and workspace
agents, Grok Bot, OpenClaw, each search-verified third-party on 9 Sep
and framed as what it is and who it is for, not training), then a
four-step build of one bot in Claude, the Friday enquiries bot, on a
Cowork scheduled task. James asked for the vendor slides and the build
after hearing the case against; both are his call. Three prompts, on
the shelf under `Reference · Chatbots, Agents and Bots` as
`design-the-bot`, `bot-test-run`, `friday-enquiries-bot`. Card at
`assets/thumbnails/bots.jpg`, source `bots/thumbnail.html`. The deck
check covers it.

| Session | Folder | Slides | Prompts |
|---|---|---|---|
| One, AI Foundations | `ai-foundations/` | 30 | 6 |
| Two, Make Claude Yours | `make-claude-yours/` | 37 | 5 |
| Three, Work That Runs Without You | `runs-without-you/` | 17 | 4 |
| Reference, Chatbots, Agents and Bots | `bots/` | 26 | 3 |

On 12 Sep James supplied two cards in chat rather than on a branch, and
both were reviewed against the bar the same way; the entry is in
`notes/sunday-brief-reviews.md`. The recipe `ai-search-check` went on as
written, with its cadence reconciled (`where` said quarterly while `when`
filed it monthly). The prompt `four-block-image` failed the mechanical
duplicate test against `image-prompt`, same type, same moment, same
levers, but carried two blocks the shelf never had, LAYOUT and TEXT. James
chose the skeleton, so the two were split by subject rather than merged:
`four-block-image` is the image card, and `image-prompt` narrowed to video
and gained a run-length line. Its id did not change, because links to
`#image-prompt` may exist; only the title, hook, `where` and body moved.
The shelf is 39 cards. `four-block-image` was
rewritten the same day after James said it gave the reader nothing: it
carried four labels and no example, which fails item five of the review
standards. It now shows one filled-in brief above the blank.

On 13 Sep the shelf gained its first station. James supplied a finished
Research section, seven prompts built on the six levers in order, and asked
for headed areas so a reader can pick the kind of work they are doing.
That resolves the `topic` field deferred on 6 Sep: the field is called
`station`, it names an area of work rather than a source, and it sits
alongside `when` rather than replacing it. `STATIONS`, `STATION_NOTES` and
`STATION_HEAD` live next to `LEVERS` at the top of the script. The vault
chooser gained a second row, "Or pick an area", and the filter row gained
an Area chip. Picking an area shows a header block (the routing table, the
shared rules, a count) above that area's cards. A card with no station
never appears in a station view, so nothing else on the shelf moved, and a
deep link to a station card opens its area automatically.

The seven Research prompts are `trust-test`, `shortlist`, `briefing`,
`idea-test`, `business-check`, `post-call-intel` and `build-path`, all
`sec:'Research'`, `station:'research'`, `added:'2026-09-13'`, all six
levers on each. They are byte-identical to the file James supplied and
were verified as such after insertion. They are far longer than anything
else on the shelf: 4,809 to 9,598 characters against a shelf median of
1,065, which is part of why they needed their own area. The shared blocks
behind them (constraints, evidence grades, verdict labels, complexity
tiers) are versioned at `notes/research-engine-master.md`; change a rule
there first, then paste it over the same block in every prompt that uses
it. The shelf is 46 cards. Its copy also moved from sessions to courses,
matching the front page.

Same day, James read the cards and said the prompt text looked strange and
did not explain why he would use it. Both faults were mine. The cards
dropped a reader straight from a long all-caps `where` line into
`<my_input>` tags and `## Role` headings, and `flow()` was reflowing that
machine-facing scaffolding into runs of prose. And the explanation existed
in the file he supplied: each prompt carries the question it answers, what
to include, what comes back and a numbered how-to, and only "use it when"
had been carried across. Two fixes. `flow()` now returns a prompt
untouched when it carries its own structure (a line starting with a
markdown heading or an XML tag), so authored prompts of that kind display
as written; older cards still reflow exactly as before. And an optional
`brief` field on a card renders above the levers strip: the question in
full size, what to give it and what comes back side by side, and the
numbered steps behind a collapsed toggle. All seven `where` lines were
shortened, because that style sets them in uppercase mono and a 130
character sentence in caps is unreadable. Any future long prompt card
should carry a `brief`.

Later on 14 Sep the shelf was reworked again after James read it and said it
was still confusing. Four faults, all his, all real.

The primer said "Those five are the six levers in working order" over five
lines, and Tone was not among them. It is now six lines, one per lever, with
the lever name as the marker in the left margin so a reader can point at a
line and name it. Retitled The method in six lines.

The filter row was 25 chips of jargon. The type values (interview,
instructions, rules, review, writing, image, scheduled) meant nothing to
anyone who had not sat in a course, so they now say what a card does for you:
Asks you questions, Writes your setup, Sets the rules, Checks your work,
Writes something you send, Makes a picture, Runs on a timer. The group is
headed What it does. The Lever chip went entirely, because after the strip
came off the cards it filtered by something invisible. `before-acting`
shortened to Before you act. The keys never changed, only the labels, so
every card's stored `type` is untouched.

Recipes sat inside the prompt lists with nothing marking them. Each moment
now splits into two headed groups: Prompts to copy, then Step by step. An
empty group never renders, and `applyFilters` hides a group with no visible
card as well as an empty section.

The prompt is now told apart from the writing around it. It sits on a navy
wash (`--prompt-bg` `#EBEFF3`, a new token, same family as the navy) in navy
ink rather than ink on white, under a coral label reading The prompt, copy it,
paste it into a new chat. Recipes get The steps in slate.

And the long explanation folds away. James asked for a dropdown called The
reasons holding the detail, with the prompt directly below and the card head
answering only what is this for and how does it help me. The `brief` block on
the seven Research cards now sits inside a closed `<details class="reasons">`,
with the inner steps toggle flattened so there are no nested dropdowns. Those
cards go from 1,240px to 591px closed, which is the "too much to scroll"
complaint fixed. All 47 ids unchanged, script parses, no sideways scroll at
1440, 1280, 820 or 390.

Last on 14 Sep, the shelf gained a fill-in layer. A prompt with five or six
bracketed blanks scattered through it is the one nobody edits correctly by
hand, and missing one gives a broken answer. Five cards carry three or more
real blanks and now carry a small form above the prompt: `write-the-quote`
(6), `week-of-posts` (5), `write-the-sop` (4), `difficult-email` (4),
`image-prompt` (4). What a client types goes into the prompt on screen and
onto the clipboard. A blank offering a choice ("low / medium / high") renders
as a dropdown rather than a text box.

Two rules make it safe. A bracket in capitals is a marker the AI outputs
(`[CONFIRM]`, `[CHECK]`, `[CHECK CURRENT DOCS]`, `[NEEDS CONFIRMING]`) and
never becomes a field, which is why the Research cards get no form despite
having brackets. And a card with nothing typed is byte-identical to the
authored prompt, verified across all 43 prompt cards, so an untouched card
behaves exactly as it always did. Substitution is split and join rather than
a regex, because a blank's label carries slashes and commas a pattern would
eat. Clearing every field restores the authored text exactly.

The shelf was scoped honestly before it was built: 24 of 43 cards have no
blanks at all, so this was never a whole-shelf feature. Do not extend it to
cards with one or two blanks; the form costs more attention than it saves
there.

Two more faults James found reading it back, same day. The primer read as
clutter because the lever name and the bold lead said the same thing twice:
ROLE followed by "Give it a role". The restatement went, the numbers went,
and the six lever names are now the only marker, aligned down the left. The
raggedness behind the complaint was a specificity bug: `.about ol li` outranks
a bare `.levers-list li`, so the list stayed flex and kept drawing its
counter. The rules now carry the parent selector.

And the Research prompts opened with `<my_input>` and `## Role` before a word
of English, which James said reads as code and stops a client copying it.
Fixed by display only: the tags dim to a light slate, the headings drop to
slate, and a plain line above the panel says to type in the square brackets
and leave the faint lines alone. The prompts themselves are untouched and
still byte-identical to the file James supplied. That is safe because
`copyText` reads `s.prompt`, the stored text, never the DOM, which was
verified for all seven cards after the change.

One bug was introduced and caught in the same pass, worth recording because
the shape of it will recur. The dimming regex ended `\s*$` under the `m`
flag, and `\s` swallowed the newline after each tag, so every Research
prompt lost a blank line on screen while the clipboard stayed correct. It is
`[ \t]*$` now. The check that caught it was diffing the rendered text against
the authored text, not eyeballing the render, and all 43 prompt cards are now
verified to display exactly what they store.

Earlier on 14 Sep the levers strip came off the cards. James said there was too much
reference to the six levers and the page had gone too busy to use, and he was
right: every prompt card drew all six levers as boxes with the unused ones
greyed, so a card pulling three levers still showed six. Across 43 prompt
cards the average was 4.1 lit, and 30 cards carried at least one dead box. The
levers are taught once now, in the primer at the top of the shelf and in the
courses, and the card is the prompt. Hard rule 3 is untouched: the six labels
and their order are unchanged, they just stop being repeated 43 times. The
Lever filter chip reads `data-levers` on the element, not the strip, so it
still works and was tested (Tone returns 19 cards, matching the source).

Two changes went with it. The `where` line came out of tracked uppercase mono
into sentence case at 13px, because it is the second line a reader meets and a
long one set in capitals is unreadable, the same fault fixed on the Research
cards the day before. The authored `where` text was not reworded, only
restyled. And the `brief` block on the seven Research cards was made properly
readable at James's request: body and steps from 14.5px to 15.5px with more
line height, labels from 10px to 11px with the tracking cut from .2em to
.12em, and the prompt itself from 13.5px to 14px with more room above it. All
46 ids are unchanged and all 43 prompt bodies are byte-identical, checked
against the previous commit.

On 13 Sep a third-party article on AI privacy (Ruben Hassaid, shared by
James) surfaced a defect in live training material, which is worth more
than the article was. Two slides in Make Claude Yours were corrected, and
the deck check passed after. "The private chat" said an incognito chat is
"not saved, not remembered, and not in your history", which is true for
the individual and incomplete for the client it was written for. Anthropic's
own pages confirm an incognito chat is kept for 30 days (longer under an
Enterprise custom retention setting) and appears in the organisation data
export a Team or Enterprise Primary Owner can run. The slide now says
private from your sidebar, not from your employer. "Your chats stay yours"
gained the consequence of leaving the training toggle on: Anthropic keeps
consumer chats for up to five years with it on, against 30 days with it
off. Both verified through WebSearch against `support.claude.com` and
`privacy.claude.com`, which are reachable in results even though direct
fetch is blocked.

The article's own hook was not used and should not be. It tells the
Navier-Stokes story as Buckmaster and Alpoge solving the Millennium Prize
problem first and OpenAI then cracking it after hearing a rumour. The
record is contested: OpenAI says their work addressed the forced Euler
equations, a related but distinct problem, and that Buckmaster's Codex
prompts in the preceding two months could not have influenced its system
including through training, while conceding it cannot rule out
de-identified data contributing generally. Repeating the article's version
under James's name would put a one-sided account of a live dispute in
front of clients. Sources: openai.com/index/navier-stokes-solution,
Quanta, Fortune and TechCrunch, all 8 Sep 2026.

A monthly fact check went in on 13 Sep, at James's request, after the
privacy article showed how quietly a live slide can go wrong. Three files:
`notes/fact-register.md` lists every claim in the members area that can go
stale, 33 rows since the privacy page landed, each with where it lives, when
it was last checked and its
source grade; `notes/fact-check-prompt.md` is the versioned routine prompt;
`notes/fact-check-log.md` takes one entry per run. The register is
deliberately bounded. A claim earns a row only if it asserts something
about a third-party product, plan or policy and a client acting on it
while wrong would be misled. Teaching and method are not on it: whether a
technique still earns its place is James's judgement, not a fact a routine
checks. Magnum pricing is never a routine's to touch.

The routine is `trig_01Ug88bf3JAkccEhX6f7Nd2x`, cron `0 21 1 * *`, the 1st
of each month at 21:00 UTC, 7am Gold Coast on the 2nd, fresh session each
fire, first run 1 Oct 2026. It never edits `main`: it opens a branch named
`fact-check/<date>` and emails James, the same shape as the Sunday Brief.
It cannot work until James adds `webes77/magnum-guides` to the routine's
sources and attaches Gmail in the Routines UI, because a session cannot do
either. Two rows are standing exceptions it will report every run until
James closes them: row 11, Record a skill, never seen in the live product
from here, and row 15, the Cowork tools claim, James's own observation with
nothing third-party either way.

Two things were agreed on 13 Sep and not built. Both were built on 14 Sep and
are below.

**The privacy reference page.** Built 14 Sep and live at `privacy/`, titled
"AI Privacy: What Is Kept, and Who Can See It". Undated and maintained in
place, precedent Fine-Tune, because a numbered Field Note reads as stale in
six months and privacy settings move constantly. The agreed structure shipped
as written: what happens to what you type, what is kept and for how long per
plan, who can see it, a numbered settings pass for Claude and for ChatGPT,
what never to put in at all, and a short three things. It ends on the memory
audit prompt, which is on the shelf as `memory-audit` under Setting up and is
byte-identical to the copy on the page.

The spine of the page is that three separate questions get collapsed into
one: is it stored, is it used to train, can a person read it. Different
answers, different switches, and the third is the one nobody asks about. The
sharpest thing on it is the incognito point from 13 Sep, now given its own
section: private from your sidebar is not private from your employer.

Every claim was search-verified against the vendors' own pages under hard
rule 10 and the page carries its sources. Two exceptions are marked on the
page itself: the Claude memory menu paths are third-party reporting, because
nobody has seen those menus in the live product from here. Nothing from the
Hassaid article's Navier-Stokes opening, for the reasons above.

One judgement call worth knowing about. The page is undated as agreed, but
the footer carries "Settings last checked · 14 September 2026". A page of
nothing but third-party policy needs to tell a reader how fresh it is, and
that is not the same as numbering it like an issue. Eleven rows went into
`notes/fact-register.md` (23 to 33) so the quarterly re-check has something
to work, and the footer date gets updated in the same commit as the re-check.

Front page: a third reference line under the courses, beside Chatbots and
Fine-Tune. Card at `assets/thumbnails/privacy.jpg`, source `privacy/thumbnail.html`.
Not a deck, so `tools/check-decks.js` does not cover it.

**The weekly Field Note routine.** Built 14 Sep. Both open questions were put
to James first and he settled both.

Where the week's idea comes from: the Sunday Brief, not a second pass over the
same inbox. The Sunday Brief already ends LEARN THIS PROPERLY with `FIELD
NOTE: yes` plus a headline or `FIELD NOTE: no`. That line is now the
commission, and it goes into the week's vault file as a fifth section,
`## field-note-commission`. The Wednesday routine reads the vault file, never
the inbox. That was not only a duplication argument: the Sunday Brief's Step 7
trashes the week's newsletters after it sends, so a second reader could not
work even if it were wanted. When the verdict is `no` the routine does not
skip the week, it falls back to a Prompt Shelf card that has never carried an
issue. Forty-six cards against four issues, so the fallback has years in it.

How much it writes: the scaffold, not the prose. James rewrote 03 and 04 in
his own voice, so a routine writing finished sentences is writing something
that gets thrown away. What took the hour was everything else, and that is
what arrives done: the seven pages, the five rules, the prompt card checked
against the review standards, the five exercises, the head tags, the card
source, the card image, and both index links. Every block he writes carries an
`EDIT · VOICE` comment and the email lists them, so he can work from the email
alone. A coral draft band sits at the top of the page until he deletes it, and
the check fails while it is still there.

Five files carry it. `templates/field-note-template.html` is issue 04's shape
with the copy taken out and every editable spot marked, spliced from 04 so the
house style and the print rules are the same bytes. `tools/check-field-note.js`
is the gate: house rules, page numbers, one masthead number, one footer run,
head tags against the filename, card source and card image, both index links,
and under `--shape` the template's seven pages, five rules, one prompt, five
exercises. It passes on all four live issues, and its one warning, that Field
Note 01 has no card source, is the gap already recorded under Next.
`notes/field-note-prompt.md` is the versioned prompt, `notes/field-note-log.md`
is the per-branch log and the list of cards already taught, and
`newsletter/README.md` carries the whole thing.

The routine is `trig_016pPJPsm8D3yUZs81wquraU`, cron `0 20 * * 2`, Wednesday
6am Gold Coast, fresh session each fire, first fire Wednesday 16 Sep. It drafts
onto `field-note/<date>` and emails James. It never publishes, never pushes to
`main`, never opens a pull request. Both prompts were pushed to their live
routines with `update_trigger` and read back byte-identical, so
`notes/field-note-prompt.md` and `notes/sunday-brief-prompt.md` are what
actually runs.

Two things James must do in the Routines UI before 16 Sep, neither doable from
a session. Add `webes77/magnum-guides` as the routine's repository, and attach
Gmail and Google Drive. `create_trigger` refused the connectors outright: this
organisation does not allow it, and a session can only pass through connectors
it holds itself. Until both are done the first fire has nothing to read and no
way to report.

One thing to watch rather than assume. The bet is that a scaffold is worth
having. `notes/field-note-log.md` is where that gets judged: if James finds
himself rewriting the rules and the exercises as well as the voice blocks, the
routine is doing the wrong half and the answer is to narrow it, not to widen
it. Give it a month.

**The team seats guide and its recommendation tool.** Built 14 Sep, live at
`team-seats/`, titled "Should You Move Your Team onto Paid Claude or ChatGPT
Seats?". James supplied the finished prose and a tool spec; both were locked
and neither was rewritten. The prose on the page is byte-faithful to what he
handed over, verified by diffing the rendered text against his file, and the
section order is his.

It was built twice on the same day and the second version is the one that
matters. The first carried a flat cost calculator, staff count in and both
platforms' cost out. James replaced it, and the reasoning is worth keeping
because it will apply to the next tool: the calculator answered "what does
this cost", which is a question with no interesting answer here, because the
two platforms price identically. The decision an owner is actually stuck on
is personal accounts versus a team plan, which does have differentiating
factors. The tool now asks four questions (team size, turnover, how sensitive
the work is, who is already paying personally) and returns a lean with the
reasons for that specific situation. Platform choice dropped out of the tool
entirely and lives in the guide as the second question.

Scoring runs one way only, toward Team, and Personal is the default lean when
the score stays low. That was the spec's call and it is a good one: points in
both directions double-count the same fact. Four bands, not two, so mixed
signals can be said out loud while still landing on a side every time. Max
score is 7. The score is never shown to the reader; it is an internal
weighting. All 81 answer combinations are tested, and the test asserts more
than the band: that no bullet describes an answer the reader did not give (a
"some turnover" answer never comes back as "high turnover"), that no template
placeholder leaks, and that bullets never repeat.

The weighting flaw flagged on 14 Sep is fixed. Team size used to cap at +2,
the same as turnover and sensitivity, so headcount could never carry a verdict
on its own. The 11 to 15 band scores 3 now and the maximum is 8. Twelve of the
81 combinations changed band, all of them 11 to 15 teams, and the shape of the
change is that a large team with one mild secondary factor now tips to Team:
eleven to fifteen people with some turnover and nothing else was a Personal
lean and is now a Team lean.

Two things about that fix are worth keeping, because both were wrong in the
first telling of it.

The worked example given to James was not a case that moved. Eleven to fifteen
people, stable, non-sensitive, nobody paying, scored 2 before and 3 after, and
both land in Band 2. The argument for the fix was right and the example chosen
to carry it was not. Check a proposed weighting change against the band table,
not against one case that sounds persuasive.

And the fix broke the Band 4 summary, which no test caught because the summary
was a fixed string. At +2, Band 4 could not be reached without turnover
scoring at least 1, so "Team size, turnover, and the kind of work going
through it all point the same way" was always true. At +3 a stable team can
reach Band 4, and that line then claims agreement from a factor that scored
zero. It is now used only when all three really do agree; otherwise the
summary names the two factors that carry it. The test asserts it: a summary
may never name a factor the reader scored zero on.

The page layout changed with it. Six accordions, all closed on load, headed
with the questions a client actually asks ("What's the catch?", "What happens
to a staff member's chats if they leave?") rather than the guide's own
section nouns. Native `<details>`, no library, multiple open at once so two
sections can be compared. The closed stack is the contents page, which is why
the old contents strip came off: it would have been a second index of the
same six things. Page order is the short version open, the tool, the
accordions, then What It Comes Down To open.

A link with a hash opens its accordion rather than scrolling to a closed
heading. That covers the verdict's link to the Cost section and any link
someone pastes later.

No price is computed anywhere on the page now. Every figure is hand-written
HTML in the Cost accordion, so a price change is made in four places (the
table, the worked examples, the short version, the footer date) and the tool
never needs touching.

The $100 bug, reported 14 Sep: there was not one. 20 staff at $20 returned
$400 on every input path tested, typing, spinner, paste and the monthly
toggle, and the arithmetic was correct at 2, 5, 10, 19, 20, 50 and 250. The
only state producing $100 was five seats, the field's hardcoded default on
load, and the static worked-examples list four lines below reads "5 staff,
annual billing: $100/month". Most likely the page at rest was read as a
computed answer. The calculator is gone either way. Worth recording because
the shape will recur: a tool that renders a default result on load looks
identical to one that has answered you. The new tool opens on question one
and shows no verdict until four answers are in, which removes that failure
mode by construction.

Fifteen rows are in `notes/fact-register.md` (34 to 48) because nearly every
line of this page is a third-party product claim. One caveat is recorded
there and matters: James verified the prices against `claude.com/pricing` and
`openai.com/business/pricing` before handing the content over, and those
hosts are blocked from the sandbox, so nothing on this page was re-verified
from a session. Under hard rule 10 the first fact-check run over rows 34 to
48 is a first check, not a re-check.

Front page: a fourth reference line under the courses, beside Chatbots,
Fine-Tune and Privacy. That is the minimum needed to stop the page being an
orphan and it uses the existing `.ref` pattern with nothing moved. James
asked on 14 Sep to be asked before the front page is touched, so if the
slight redesign relocates where references live, this line moves with them.
Card at `assets/thumbnails/team-seats.jpg`, source `team-seats/thumbnail.html`,
re-rendered when the tool changed because the old card advertised a
calculator. Not a deck, so `tools/check-decks.js` does not cover it, though it
was run and passed.

Three things landed on 15 Sep after James read it back, each as its own
commit at his instruction.

The verdict opens by restating the answers. One sentence under the headline:
"Based on a 6 to 10 person team with some turnover, mostly personal use, and
nobody currently paying, here's what fits." Every phrase comes from the answer
tapped rather than a paraphrase, so it introduces no wording the reader has
not already seen. Each option carries a `recap` field for this, kept separate
from `sum`, which the Band 3 and Band 4 summaries use, because the two slots
need different grammar: "a stable team" reads correctly in "Between a stable
team and regular client data" and wrongly in "a 2 to 5 person team with a
stable team". All 81 recaps are distinct and well formed.

A reset you can reach. One already sat on the verdict card, which was the part
worth checking, but on a 390 by 844 phone it was 833px down an 883px block. The
head bar carries the same control now: "Four questions" while asking, "Your
answer" with Start again on the right once the verdict shows. Both run one
`restart()`. The bug found doing it is the one to remember: the head element
was held in a variable named `head` and `verdict()` declares a local `var head`
for the headline string, so the local shadowed the element and the bar silently
never updated. It is `headEl` now, and the test caught it only because it
asserted the control exists and is visible rather than trusting the code to
have run.

And the page took the index-entry headings from `4acf4ac` the same day. It was
built on the old 12px mono `.label` and carried both faults that pass found
elsewhere: the masthead breadcrumb reused `.label`, and every section put an
h2 directly under it. So `--coral-ghost`, `.crumb` for the breadcrumb, three
numbered index entries, and `.label + h2` stepping down to a deck line, taken
from `brand/magnum-house-style/reference/tokens.css` rather than copied off a
peer. The six accordion headings are deliberately left unnumbered: they are
already the page's index, and two numbered indexes on one page is the busyness
the change exists to remove.

Fixed the same day James asked, and wider than he asked, which he was told.
He named Band 3, where the summary listed two factors the recap had just
listed. The same fault was in all four: Band 1 paraphrased three of the four
recap items, Band 2 repeated the factor its own headline names, and Band 4
named the categories. One fault, four instances, all of them introduced by the
recap rather than present before it, so fixing only the one he saw would have
left three for him to find.

Each summary now carries only what the recap and the headline do not. Band 1
says what a team plan would buy that he is not already getting. Band 2 says
nothing else in the answers is pushing the same way yet. Band 3 says more than
one thing is pushing at once, which is where the per-seat bill starts paying
for itself. Band 4 says nothing in the answers pulls the other way, which is
true for every combination in that band because no answer in this model ever
scores toward Personal, so a zero is neutral and never opposed.

Two things fell out of it. `topTwo()` existed only to feed the two summaries
that named factors, so it is gone. And the Band 4 branch added earlier the
same day, the one that picked between a fixed line and a named pair because
the fixed line could claim turnover agreed when it had scored zero, is gone
with it: no factor is named there any more, so the fault cannot recur. The
assertion that caught it stays and now holds trivially, which is the right
place for a guard.

The test carries the new rule too. It splits the recap sentence into its
phrases and fails if any of them appears in that verdict's summary, so the
next person to write a summary cannot reintroduce this without the suite
saying so.

Two small things to know. The page carries one piece of prose that is not
James's: the masthead standfirst, which is page furniture the guide file did
not have. And two gaps in the spec were filled rather than queried, both
noted for him: Band 2 gets no caveat line (the spec gives one only to Bands 1
and 3, and Band 2's headline already carries the watch-it message), and ties
between equal-scoring questions break in the order sensitivity, turnover,
size, spend.

The Manus Bridge walkthrough went live on 11 Sep as the second Tool
Manual, at `manus-bridge/`, with its card source beside it and the card at
`assets/thumbnails/manus-bridge.jpg`. It qualifies under the 4 Sep Tool
Manuals rule on both counts: Manus does a job Claude does not, and the
bridge has done paid work (one client at $250 plus GST as the test install,
a second quoted at $500 plus GST). The page is one file in the house style:
what it is, how it operates, what it can and cannot do, a five-stage
run-through with copy buttons, and three habits. The example products are
five office chairs from a furniture catalogue with supplier names and SKUs;
the client's name was removed under hard rule 5. The bridge itself is not in
this repo; it ships to clients as a zip from James's Mac. Not a deck, so
`tools/check-decks.js` does not cover it. One claim on the page is observed,
not search-verified, under hard rule 10: that servers added through
`claude_desktop_config.json` show their tools in Cowork sessions and not in
standard chats. That is what James's own Mac did on 3 and 11 Sep; nothing
third-party was found either way. If a client reports the tools in a
standard chat, the "What it cannot do" wording is the line to soften.

The front page was reworked on 11 Sep after James said it read as busy,
the writing was too light, and it needed a better index. The layout did not
change: masthead, Start Here, the courses, the shelf, This Week, Tool
Manuals and By Industry are where they were, and no URL moved. Seven
previews were built and thrown away; James chose the original layout plus
only what worked, and that is what shipped.

What changed. The six levers now sit beside the masthead headline as six
sliders, drawn in the deck's figure language, clear of the headline at
1440, 1280 and 1024 and hidden under 820px. The section nav lifted out of
the masthead into a bar that sticks to the top, marks the section you are
in, and collapses to a dropdown under 820px. Contrast was measured, not
eyeballed: `--mute` went from `#7A7A7A` (4.14:1) to `#63615C` (5.97:1), a
new `--coral-text` `#C63A2A` (5.02:1) carries every small mono line, the
section notes and card metadata moved onto body and char ink at weight
500, and the dark card's date went bright coral (2.8:1 to 5.32:1). Every
text and background pair on the page passes at both widths. One oversized
levers watermark sits in the lower right of the paper, hidden on the phone
and in print; it is a single mark, not a repeating texture, so the grid
retired on 9 Sep stays retired. The copy is neutral for a public reader:
courses rather than sessions, and no line assuming the reader sat in a
room. The `#sessions` anchor is unchanged.

`--rust` is `#EF4029` everywhere since 14 Sep. James said go, and the sweep
ran across 34 HTML files, ten house-style docs and skill files, and all
fourteen share cards, re-rendered with the fonts inlined.

The sweep carried a second change it could not do without. `#EF4029` is
3.73:1 on paper, so it fails AA for normal text. So did the coral it
replaced: `#DE4A3C` was 3.94:1, also under the 4.5 bar, which means the site
had this fault before the hotter value arrived and the front page was the
only page already fixed. Every page now carries both tokens, the front
page's pattern taken site-wide: `--rust` `#EF4029` for display type, fills,
borders and figures, and `--coral-text` `#C63A2A` (5.02:1) for anything
small enough to read. Which rules needed which was measured in the browser,
not guessed: an audit walks every element on fifteen pages, computes the
contrast against its real painted background, and reports failures by
selector. It went 80 failures to zero on coral, and zero is the number to
keep. Corrected 15 Sep: that audit was scoped to coral and did not catch
`--mute`, so "zero failures" was overstated on the day. See the grey sweep
below.

Two faults the 9 Sep restyle missed turned up in the same pass. `fine-tune`
still set Inter in three SVG text elements, and `templates/guide-template.html`
set Inter as its body font, so anything built from that template inherited a
retired typeface. Both now carry the house faces. This is the exact trap the
gotcha below warns about: a case-insensitive grep for "Inter" matches
"interaction", "interface" and "Interview", which is how they survived.

The paste-ready sources were carrying the same fault they exist to prevent.
`brand/magnum-house-style/reference/tokens.css`, the two `paste-block.md`
copies and `brand/house-style-block.md` all set `.label` at 12px in
`var(--rust)`, and all shipped `--mute:#7A7A7A` (4.14:1), the value the front
page moved off on 11 Sep. So anything built from the canonical block
inherited two contrast failures on day one. Fixed 14 Sep in all five files,
and the header comment now states the two-coral rule rather than leaving it
to be rediscovered. Corrected 15 Sep: the 14 Sep pass changed the CSS in
`tokens.css` but not the prose lines in the two `paste-block.md` copies,
`brand/house-style-block.md` or `magnum-client-rollout-doc/SKILL.md`, which
still named `#7A7A7A` in words. Those are fixed now. The lesson is that a
value lives in two forms in these files, a declaration and a sentence, and
a sed on one does not touch the other. This matters more than it did: James connected Claude
Design to GitHub the same day, so these files stop being a zip he remembers
to re-upload and become what design work actually reads.

`prompts/index.html` also used `var(--coral-text)` without ever defining it,
from 13 Sep when the brief block landed. Undefined, so those labels rendered
in plain ink rather than coral. Defining the token everywhere fixed it.

Two things the front page still carries that James flagged and chose to
keep: Start Here and the courses list the same three courses twice, which
is baked into the layout he prefers, and the shelf appears in both places.

On 7 Sep the homework slides came out of all three decks ("Before next
time" in one and three, "Suggested Tasks" in two). James does not want
anyone leaving with tasks. Make Claude Yours gained "The map" after "What
gets built": the four parts (Projects, Skills, Cowork, Code) and the two
underneath (Connectors, Schedules), lifted from his July talk deck "How to
Use Claude in 2026", which stays a talk deck and is not on the members
area. Two points were sharpened from the same deck: the four things a
project holds, and the two-minute test for a skill. Later on 7 Sep, for
a large online group session: The order became Today, an agenda in three
columns (step, what we do, why it matters) using a new `rows` layout in
the engine; the connector slides gained a third before-and-after line and
a six-tile slide of things to say once a connector is on; the voice slide
now teaches Wispr Flow, with no price on it; The instructions box was
retitled Introduce yourself to Claude. Deck is 36 slides.

Later again on 7 Sep: every deck has a Skip basics switch (SKIP BASICS in
the bottom bar, or the B key, or `?short` on the URL). A slide marked
`basic:true` drops out of Next and Back while it is on and greys in the
slide list, so one deck serves a room that already knows the basics. In
Foundations five slides carry it: What it actually is (rewritten to say
plainly what it is), Put it first, You are using the tip, It reads what
you hand it, Stop using it like Google. The button hides itself in a deck
with no basic slides. Foundations also gained the Today agenda in rows,
Wispr Flow on the Talk-It-Out slide, and two prompt edits (Talk-It-Out
and the overdue invoice) mirrored on the shelf. The five session-two
prompts were rewritten the same day against the review standards, deck
and shelf together.

Later on 7 Sep the Foundations lever section became one slide per lever
(rule in a line, then a vague ask beside a specific one and what each
gets back). The examples live in `EGS` above the slide array, two
sets: a trades business and an occupational therapy practice. The line
`const EG = EGS.ot` picks the set the slides show; James wanted it on
the main slides with no URL switch, changed by hand for each room. It
is on the OT set for a session on 8 Sep. Add a set for another field
there. No client is named in any set (hard rule 5). Both sets pass the
deck check.

Later still on 7 Sep, from James's own practice: Foundations gained two
prompt slides after Fresh chat, every job. Make it keep a status note (P5: a
standing rule given once at the start of a long job; STATUS.md in the
Cowork folder or a note at the end of every chat answer, and "pick up"
restarts from it) and The rescue (P6: paste the whole drifted chat under it,
get back where it went wrong and a fresh brief to restart from). Both
are on the shelf as `state-of-play` and `chat-rescue`, deck and shelf
identical. Foundations is 30 slides, six prompts. The shelf is 34 cards.

Gotcha, hit four times now: a push to `main` does not reliably queue a
"pages build and deployment" run. On 14 Sep it added a detail worth having.
The push of `75aa0c7` queued no run of its own, and the run that was sitting
in the queue at the time carried `head_sha` `ab77610`, the previous commit.
So the failure mode is not always "no run appears", it can also be "a run
appears for the commit before yours". Match on `head_sha`, never on the fact
that a run exists. On 12 Sep `f3c3463` sat on `main` with
no build after four minutes; on 13 Sep the merge commit `ff68f09` did the
same, and that one went up with `main` on its own, so the earlier theory
that it was caused by pushing `main` and the branch together is wrong.
What is known: some pushes do not trigger, and the next push to `main`
always does, carrying the earlier commits with it. So treat it this way.
Push `main` on its own, then poll the Actions API for a run whose
`head_sha` is that exact commit. If none appears within about two minutes,
push one more commit to `main` (there is usually something real to write,
otherwise the note itself) and watch again. Check the Pages deployments
endpoint, not the push output: `git push` reporting success says only that
the ref moved. Never tell James something is live on the strength of a
push.

Also live: Fine-Tune (`fine-tune/`, restyled to the house style on 9 Sep
at James's request, content unchanged, safe drawing kept), the Manus
website manual, AI for Buyer's Agents (`ba-growth/`, the only By Industry
entry; restyled 9 Sep, the client name removed from its subtitle per hard
rule 5, mangled arrows and dashes repaired).

Since 14 Sep a routine drafts the next issue every Wednesday 6am onto a
branch (see the Field Note routine above). The four live issues were all
written by hand.

Five Weekly Field Notes are in `newsletter/`: 01 Clarity, 02 Context,
03 Talking (added 4 Sep, written from a note James was sent, in his voice),
04 Cutting (drafted 4 Sep evening from the 20 per cent rule in James's own
library, carrying the shelf card "Cut it to the 20 per cent"), 05 Arguing
(the routine's first draft, 16 Sep, carrying the shelf card
"Redline your own plan"). All five are
on `main` and linked from the front page and the archive; the note that 04
was still on a branch was stale and was corrected on 14 Sep.
Each issue is one self-contained HTML file with its card source beside it.
The front page shows the newest four; the archive shows all.

Make Claude Yours has been delivered to one client, on 3 Sep. Two problems
came out of that run and both are fixed: prompts were mostly off-screen, and
the deck did not follow its own agenda. Foundations and session three have
not been delivered to anyone yet.

Make Claude Yours slide 31 (Record a Skill) was checked on 4 Sep against
Claude's own announcement post on X (21 July 2026) and three third-party
writeups. Plus menu of the desktop app, inside Cowork, Pro, Max and Team
plans, desktop only. The slide matches. James has not yet eyeballed it in
the live product; that is the one remaining check.

Three product facts search-verified on 4 Sep, all third-party (TechCrunch,
Engadget, The Register, 9to5Mac): Cowork has run on the web and the phone
app since 7 July, Max plans first, other plans following; scheduled tasks run
in the cloud with no device on; chat and Cowork share memory since 25 Aug, on
by default. The decks were corrected to match. `claude.com`, `anthropic.com`
and `support.claude.com` are all blocked from the sandbox; WebSearch is the
only research channel and it works.

The Gamma sweep is done, 4 Sep. 233 decks listed, the four Claude-era ones
read. Nothing reopened the closure decision. One gap it surfaced is closed:
Foundations gained a slide, "It reads what you hand it", on photos, PDFs,
spreadsheets and handwritten notes as inputs. Details in
`notes/training-audit.md`, Source 2.

**The Cowork setup guide.** Built and shipped 15 Sep, live at `cowork/`,
titled "Cowork: What It Is and How to Set It Up". The brief at
`notes/cowork-guide-brief.md` was followed as written and not re-scoped: five
sections in James's order, the paid-plan reader assumed in the first line with
one link out to `team-seats/`, desktop and web both covered with the trade-off
kept to three lines, and two prompts at the end.

It briefly shipped as a draft, with a coral band listing six interface lines
for James to confirm in the live product. That was wrong and it is the reason
hard rule 10 was softened the same day. Read the rule before doing this again,
because the mistake is easy to repeat and it looks like diligence.

What went wrong: the research came back warning that the support site serves
one stale article alongside the current ones, and that warning got applied to
things it did not touch. Four of the six flagged lines were already A-grade
from Anthropic's own current documentation, and all four were written without
naming a button, an icon or a menu, so they survive being slightly wrong
anyway. Flagging them bought nothing and sent James to go and check his own
training material, which is the opposite of what the fact check routine exists
for. He said so, and he was right.

One of the six was real, and it was one question rather than a task: whether
Cowork reaches into a folder and moves files or only reads them. The whole
clear-the-desktop prompt rests on it and the only evidence was James watching
it happen on 9 Sep. He confirmed it on 15 Sep, from memory, in one sentence.
It moved the files itself. That is the shape this should take next time: ask
him the question only he can answer, and ask it as a question.

The band and all six marks are gone. One caveat stays, in the page's own text
in the privacy page's style, because it is the one thing on the page that is
not Anthropic's own words: the access button's exact wording is
community-sourced, so the page names no button and tells the reader it may
read differently on their screen.

Twelve rows went into `notes/fact-register.md` (49 to 60). Row 55 is the only
one below A grade and the page says so itself.

The research turned up one documentation hazard worth keeping. Anthropic's
support site currently serves both a current and a stale version of article
13345190. The stale one describes Cowork as desktop-only with everything
running on your own machine, which was true earlier this year. Anything that
appears to contradict this page wholesale should start by establishing which
version it is reading.

Five prompts, all reviewed against `notes/prompt-review-standards.md`, all on
the shelf and byte-identical to the page, verified by extracting from both
files and comparing rather than by eye.

It shipped with two, the two the brief named, and James came back the same day
asking whether the prompts showed what Cowork does that a chat cannot. Half
right, and the half he was right about is the one worth recording.
`clear-the-desktop` does demonstrate it. `writing-style-skill` does not: a chat
with Gmail connected reads sent mail perfectly well, so it was sitting on the
page as a demonstration of nothing. It stays, because it is the thing that
makes everything written afterwards sound like him, but the page now says
plainly that it is the odd one out rather than implying otherwise. The brief
said "named so far by James", which should have been read as a starting point
rather than a list.

Three were added, each chosen because a chat cannot do it at all.
`sort-by-contents` opens every file and files on what the document says rather
than its name, which is the job nobody does by hand because it means opening
three hundred files. `folder-to-spreadsheet` reads a folder of receipts and
invoices, including scans, and writes a spreadsheet next to them with a total,
and it never calculates a figure it could not read. `scheduled-job` is the one
with no chat equivalent whatsoever: it makes the job prove itself once while
James watches, then puts it on a schedule that runs on Anthropic's servers with
his machine shut. Its last rule is the one worth keeping, that a run with
nothing to report writes so plainly, because otherwise a broken job and a quiet
week produce the same empty folder.

Two carry the safety rule the brief called non-negotiable, in their own text:
`clear-the-desktop` and `sort-by-contents` move and never delete, everything
goes to one dated folder, and each writes a record listing every move so any
single one can be undone by hand. `writing-style-skill` stops before saving so
James saves the skill himself, which is the draft-for-approval rule from the
standards.

**The page folds its prompts, from 16 Sep.** James said it read heavy for a
live training session and asked for the argument both ways. The measurement is
the useful part, because the obvious answer was wrong.

It was 2,330 prose words, 18.5 phone screens, twelve minutes, the longest page
on the members area. But the language was never the problem: the prose averages
16 words a sentence and 7 of 123 sentences run over 30. Sections 01 to 04 are
1,169 words and six screens together. Section 05 was eleven screens on its own,
sixty per cent of the page.

Condensing was tried and failed, which is worth recording because it will be
proposed again. Cutting the prompt commentary from 791 words to about 530 and
adding a short version block saved 262 words, took 18.5 screens to 17.3, and
pushed the first prompt further down. The estimate given to James beforehand
was 1,400 words and twelve screens, and it was wrong. The floor is the prompts
themselves: 1,189 words that exist to be copied, so no amount of prose trimming
takes the page under about nine minutes. It was a structural problem being
treated as a word-count problem.

What shipped folds each prompt behind a "Read it first" toggle, which is the
pattern the shelf already uses on the Research cards. 18.5 screens to 12.4, a
third off, with every word of every prompt still there. The Copy button sits
outside the fold, so a client takes the prompt without opening it. The short
version block stays at the top: the six setup steps and five prompt links on
one screen, which is the thing James points at in a session.

One bug made and caught, and it is the shelf's own lesson repeated. `innerText`
returns nothing from inside a closed `<details>`, because it reports what is
rendered, so Copy handed over one line instead of twenty-six. It reads
`textContent` now and the selection fallback opens the fold first, since a
range needs a rendered node. All five prompts are verified byte-identical to
the authored text with every fold shut. Never let the clipboard depend on what
happens to be on screen.

Three versions went up as `ab-A`, `ab-B` and `ab-C` under `cowork/` so James
could read them on his phone, with `index.html` untouched meanwhile. All three
are deleted. If a comparison is ever needed again, that is the way to do it:
the whole-page screenshots would not upload, because a full-page shot of the
long version is about 15,000 pixels tall and the uploader rejects it on height.

The shelf is 52 cards and gained its first new type since the 14 Sep pruning:
`does`, labelled "Does a job for you". None of the seven existing types
described a card that goes and works on your files, which is what every Cowork
card will be, so the new key is broad enough to hold the next ones rather than
invented for one card. That is one new chip in a filter row James deliberately
cut down, so it should be the last one for a while.

Front page: a fifth reference line under the courses, beside Chatbots,
Fine-Tune, Privacy and Team Seats, using the existing `.ref` pattern with
nothing moved. Card at `assets/thumbnails/cowork.jpg`, source
`cowork/thumbnail.html`. Not a deck, so `tools/check-decks.js` does not cover
it, though it was run and passed.

**A live prompt was wrong and is fixed.** P4 in Make Claude Yours, the Cowork
instructions prompt, told the model "Cowork does not read my chats, so these
instructions must stand on their own." Memory has been one store shared by
chat and Cowork since 25 August, which CLAUDE.md has recorded since 4 Sep
saying the decks were corrected to match. This line survived that correction.
The instruction was right and the reason was wrong, so only the reason
changed: it now reads "A new Cowork task does not read yesterday's chat",
which is true, survives the next memory change, and matches what the new guide
says. Fixed in the deck and on the shelf in the same commit, per the standing
rule. Same class of defect as the privacy slides found on 13 Sep: a product
fact quietly going stale inside live training material.

**Two contrast faults, one mine and one inherited.** The breadcrumb on
`cowork/`, `privacy/` and `manus-bridge/` set `--coral-text` on the navy
masthead at 2.80:1. That is exactly the fault the Manus manual had on 15 Sep,
where `#C63A2A` is tuned for paper and the navy value is `--coral-bright`;
copying the privacy shell copied the bug. All three now carry
`.masthead .crumb{color:var(--coral-bright)}`. And the `.say` block's label
set `--coral-text` on the coral tint at 4.17:1, live on both older pages and
not caught by the 14 Sep sweep, which measured coral on paper. The token set
has no small-coral-on-tint value, so the label takes ink; the coral signal is
the 5px border and the tint itself, so nothing is lost. Zero failures across
`cowork/`, `privacy/`, `manus-bridge/` and the front page at 1440, 1280, 820
and 390.

**The contrast audit is a tool now, at `tools/check-contrast.js`.** It had
been rebuilt from scratch in three separate sessions, which is how it kept
arriving with a fresh bug. Run it against a local server with one or more
paths; it exits 1 on any failure or any sideways scroll. The bug it arrived
with this time is recorded in its header and below.

**Tiles can carry an icon, from 16 Sep, and Foundations gained a card slide.**
James sent a Westpac email using tarot cards ("The Toothache", "The Vet
Visit", "The Fried Fridge") and asked for the idea on the members area, with
icons, colourful.

What makes that piece work is the naming, not the tarot. "The Toothache"
beats "unexpected expenses" because it is a specific thing that has happened
to you, and the tarot frame is the joke that licenses it. Three things
transfer: name the problem rather than categorise it, do three because three
reads as a pattern and four reads as a list, and close by turning the setup
into the product, which is what Westpac's "a Flexi Loan" line does.

What does not transfer is the illustration. Those are commissioned drawings
and this house style is flat geometric figures. Adopting an illustration set
would mean every future figure either matches it or looks like an orphan.
Said so, and built it without.

"Colourful" was the one part of the brief that fights hard rule house style,
which is one accent. It was resolved inside the existing palette rather than
by adding a hex: coral, slate and bright coral, all already tokens, all
already tile variants. Nothing new was introduced and the style checker
confirms it. If genuinely new colours are ever wanted, that is a brand
decision touching all 34 pages and James has to say it outright.

The engine change is small and shared, so it went into all four decks. A
tile takes an optional fourth element, an icon key, and an `ICONS` object
above `F` holds the SVGs. An icon paints in `currentColor` plus `--accent`,
so one icon works on any tile ground. A tile carrying an icon stands portrait
at 300px through `:has(.ticon)`, which leaves the plain tile grids untouched
and degrades to the old height if `:has` is ever unsupported. New variant
`.tile.b` is bright coral with ink text, the front page's 6.28:1 pattern.

The slide sits immediately before the levers section in AI Foundations, which
is the point: a room now feels the problem before it meets the framework.
Three cards, The blank page, The confident wrong answer, The fourth rewrite,
then two lines saying all three are the same fault and the levers are the fix.
Foundations is 31 slides. Deck check passes at all four sizes across all four
decks.

Two things James should know, both said to him. The names are a first pass and
his will be better, because he has heard how clients describe these. And three
is the discipline: a fourth card turns a device into a grid.

**The two known faults are fixed, 5 Oct, on James's word.** A tile grid whose
tiles carry an icon takes a `cards` class: three columns capped at 280px,
centred with paper either side, each tile 3:4, so the cards stand portrait at
every window. Card III's icon is one tone now: on a bright coral tile the icon
accent is ink, not cream. All five decks carry the engine change. The card
names are still a first pass and James's to change once he has said them in a
room.

**Cowork is being folded into Claude, announced 16 Sep, patched here 20 Sep.**
Anthropic is merging Chat and Cowork: three modes become two, Chat and Code,
the toggle disappears from the message box per account as the rollout lands,
and Claude routes a request itself. Pro and Max first, then Team and Free,
over several weeks. Docs and Slides launched with it. Third-party reporting:
TechCrunch, Fortune, VentureBeat and 9to5Mac, all 16 Sep.

James asked whether this meant rewriting all the training. It did not, and the
measurement is why. "Cowork" appears 163 times across 16 files, and exactly
three lines asserted the toggle. Everything else describes what it does, which
is unchanged or better: folder access, cloud schedules, connectors, and all
five prompts work identically either way. The training survived a product
being discontinued because it teaches the method and the prompts rather than
the menus. That is the argument for never writing a menu path you do not have
to.

What shipped, and the shape of it is reusable when the next product moves.
The three lines were rewritten to survive both worlds rather than updated to
the new one: "if the message box still offers Chat and Cowork, pick Cowork. If
it does not, describe the job." True today, true after the rollout, and it
does not strand the clients who have not been migrated yet. Rewriting to the
new state would have been wrong for most readers on the day it shipped, which
is the trap to avoid on a staged rollout.

A dated notice sits under the short version on `cowork/`: what is changing,
that the plan decides when it reaches you, and that nothing else on the page
moves. New `.notice` component, paper card with a 6px coral top rule, in
palette. It is dated because the whole job of it is telling a reader how fresh
it is, same reasoning as the privacy page's footer.

Two more faults came with it, both the same class and both fixed. The Make
Claude Yours slide point still said "Cowork does not read your chats", which
is the defect fixed in P4's prompt body on 15 Sep; the slide point survived
that pass. And section 01 of the guide was headed "A second mode inside the
Claude you already pay for", directly contradicting the notice sitting above
it on the same screen. It says what it does instead of what it is now.

Fact register: row 54 marked superseded with the wording that replaced it,
rows 61 and 62 added for the merge and for Docs and Slides. 62 is recorded
without being taught anywhere, so the routine can flag when it is worth
teaching.

Not done and deliberately so. The page is still called "Cowork: What It Is
and How to Set It Up" at `/cowork/`. Hard rule 8 keeps the URL whatever
happens. The title will read as dated within a month or two and should be
retitled around the capability rather than the brand once the rollout
finishes, not before. And this is not a Field Note: the 4 Sep decision sends
news to This Week in AI and keeps a Field Note for one idea taught properly.

**The full deck audit, 20 Sep, and it found something bigger than the
toggle.** James asked for every deck to be checked. The toggle was three
lines. The instructions box is worse: Cowork's Global instructions have moved
to Settings, General, Instructions for Claude. There is one box now, not two.
Skills, plugins and connectors carry over, and Cowork tasks appear in Recents
with the chats. Source: aiagentslibrary and Claude Academy via search, 20 Sep,
third-party.

Fixed, all as both-worlds wording rather than updated to the new state, same
trick as the toggle lines: the menu path in Make Claude Yours P4 and its
after-step, the Record a skill path, "Open Cowork in the desktop app" in
`runs-without-you`, "Open Cowork. In the sidebar, Scheduled" in `bots`, and
the P4 prompt body itself, which moved off naming Cowork entirely and now says
"my standing instructions for Claude". Deck and shelf together, verified
byte-identical after. Two claims beside it that were flatly false also went:
the slide point "It has its own instructions box. It needs its own setup", and
Fig. 05's caption "Each needs its own instructions".

**Cowork is gone from the teaching copy, 20 Sep, and `cowork/` is retitled.**
James said go on the whole thing, and gave the fact that moved it: the rollout
is a fortnight out, too much still framed Cowork as a separate place, and he
had no rooms in the window he could not explain it in. The argument against
had been a deck contradicting his screen in a live session, so that objection
went with his fact.

One line held and should hold again. Menu paths stay both-worlds. Rewriting
"it is a separate room" describes a concept that is already dead; writing
click-here steps for the merged version means inventing them from press
coverage, which is exactly what put a wrong instructions box in front of
clients last week. The concept went, the navigation stayed.

The tally: 112 occurrences to 44 across ten files. `cowork/` 51 to 16, Make
Claude Yours 25 to 17, the shelf 14 to 7, session three 10 to 3, the bots
glossary 9 to 3, `ba-growth` 8 to 3, the share card 9 to 3, the front page 3
to 1, Foundations 3 to 0.

Every survivor earns its place, and the categories are the rule for next time:
a URL (hard rule 8, four of them on `cowork/`), a navigation fallback ("if the
message box still offers Chat and Cowork, pick Cowork"), the dated notice which
has to name the thing it is about, one deliberate line per page saying the name
is being folded in, and Anthropic's own article titles in a sources block.

**The page is Task Work now.** Title, all four head tags, breadcrumb, h1,
standfirst, the notice heading, the contents link and the body. The URL is
still `/cowork/` and always will be. James waived the client-impact worry
himself: everyone has it as a beta, nobody paid for it, and if it changes it
changes.

The title was chosen for consistency rather than cleverness. Fine-Tune Part 03
is Task work, the Make Claude Yours section is Task work and skills, the shelf
section is Reference · Task work. One word across the members area beats a
better title on one page.

On naming the old brand, James asked whether a "(previously Cowork)" was
needed. Once, near the top, not everywhere: repeated twenty times it makes the
page about the brand again. The standfirst carries it, the glossary deck
carries it once, and `ba-growth` carries it once. That is the pattern.

**Two faults the render caught that no check would have.** The share card is
what a client sees when James sends the link, and it still said COWORK in the
diagram and "two prompts to run" when the page has five. The prompt count was
the same stale-two fault found in the page's meta on 15 Sep, surviving on the
card because the card was never re-rendered. Both fixed and the JPEG
re-rendered. Render the card and look at it whenever its source moves.

**A false claim went with the sweep.** `ba-growth` said "Cowork needs the
desktop app. The browser version can't reach your computer." It has run on web
and phone since 7 July and the work runs on Anthropic's servers, which
CLAUDE.md has recorded since 4 Sep. The line now separates the two things
correctly: the desktop app reaches files on your own machine, the rest works
on your drive, your email and the web either way.

**Fine-Tune's phone bar was broken, not busy.** James sent a screenshot. Four
controls in 334px: the Read/Present toggle collapsed to 31px and rendered as
"REA", Members area overlapped Present, Start Here ran past the edge, and all
six section links sat off-screen and unreachable. Present mode is for driving
the page on a laptop in a session, so it is hidden under 640px and the links
then scroll. Nothing overlaps, every link is reachable.

Five pre-existing contrast failures in that file went with it, all one family:
`--coral` used where the house rule says `--coral-bright` on a dark ground and
for a fill carrying ink text. The brand mark was 2.80:1, the inactive toggle
2.35:1, three coral buttons 4.44:1. Same fault fixed on `cowork/`, `privacy/`
and `manus-bridge/` earlier the same day. The file had no `--coral-bright`
token at all; it has one now.

**Fine-Tune reads as one document on a phone now, 20 Sep.** It was a
24-screen stepper with pinned bars at both ends, which is right for Present
mode on a laptop and wrong for a reference guide on a phone: twenty-four taps,
height lost to chrome top and bottom, paragraphs cut mid-sentence at the fold.

Under 640px every screen shows, the pager and the Begin button go, and the nav
click handler bails out so the links behave as plain anchors. The stepper is
CSS-driven (`.screen{display:none}` / `.screen.active{display:block}`), so the
whole change is four CSS lines and one early return. The desktop is untouched:
one screen at a time, pager, Present mode, all exactly as before.

James made the change better than it was asked for. He said the tuning itself
works better at a desk and is not a phone job, which turns the phone version
from "do it here" into "read it here, do it at your desk". A `.desknote` on the
cover says so in his register, shown only under 640px, and it is the honest
thing to tell someone: every step is copy a prompt, read what comes back,
paste into a settings box, which wants a keyboard and two windows.

**And the change exposed 26 contrast failures that were always there.** The
stepper renders one screen at a time, so the audit could only ever measure one
screen; at 390, with all 24 rendering, everything else became visible. All one
family and the third time today: `--coral` painting text under 18px, where the
house value is `--coral-text`. `.kicker`, `.chip-coral`, the opener and donext
labels, 24 step chips. `.picker-label` sat on the coral tint with no
small-coral value in the token set, so it takes ink, the same call made on the
`.say` block earlier. `.copybtn` is a coral fill with ink text, so it is
`--coral-bright` at 6.28:1. Zero failures at all four widths now.

The lesson generalises: a page that hides most of itself hides most of its
faults from every check that measures what is painted. Any stepper, accordion
or fold should be audited with everything open at least once.

**Field Note delivery was reworked on 20 Sep, and half of it is not live yet.
Read this before Wednesday.** James asked for the issue to reach him as a
WhatsApp message and a link on a Wednesday that he just checks and forwards.

Most of it already existed. The email has carried a SEND THIS block since
16 Sep: five lines, "Hi everyone", under eighty words, ready to paste. The
defect was the link in it. The routine drafts to a branch and never publishes,
so on Wednesday morning that URL is not live, and the only other link in the
email is a raw GitHub URL, which serves the page as plain text and shows him
source code. So the fix was publishing, not the message.

`notes/field-note-prompt.md` now says: when `tools/check-field-note.js` prints
PASS the routine merges to main itself and the issue is live; when it fails
nothing reaches main, the branch is pushed alone and the email opens by saying
so. The email is reordered so SEND THIS is first and READ IT HERE carries the
real `webes77.github.io` URL. The subject says live or needs a fix. Three
knock-on contradictions were fixed in the same pass, all created by the change
itself: the constraint "Never push to main", Step 12's "nothing else is
merged", and the WhatsApp paragraph left stranded mid-list once SEND THIS moved
to the top.

**The file is ahead of the live trigger and that is the thing to know.** The
`update_trigger` call was refused twice by the permission classifier, on two
different grounds, and correctly both times: it authorises a routine to
publish to a live site unattended, which is exactly the kind of change that
should carry an explicit human yes. The second refusal came after James said
go in chat, which is the point worth recording: that gate is automated inside
the session and does not read the conversation, so his agreement does not
clear it and no session should try to route around it. The live prompt
(`trig_016pPJPsm8D3yUZs81wquraU`) is untouched at 20,560 characters and still
says "Never push to main". `notes/field-note-prompt.md` is 22,611 characters.
They differ in six places, all listed in the 20 Sep commit.

The route that works is James pasting it himself, into the Instructions box on
the routine, from the file. That was recommended over adding a permission rule
to settings, because the guard has now correctly stopped the same class of
change twice and an innocuous prompt edit the same day went through untouched,
so it is discriminating rather than blanket. Do not propose weakening it.

So Wednesday 23 Sep behaves the old way: the issue drafts onto
`field-note/2026-09-23`, James gets the email, and the link in it is not live.
Until the trigger is updated, do not tell him the new flow is running. Pushing
it needs James to allow the call, and the procedure in the gotchas applies
exactly: extract, diff, Read in full, emit, then assert `live == file`.

The Sunday Brief half did go through. `trig_014BpCSeSMonkfgePpN5tBfN` is live
and byte-identical to its file at 16,905 characters, carrying the hook rule
below.

**The commission headline was going to break its own rule.** This week's
commission, already written into the vault on 20 Sep, reads "It read every file
and found the problem you didn't know you had". That opens on a bare pronoun,
which is the exact fault James threw out on issue 05 four days earlier. The
Drive connector's `update_file` only changes metadata, so the vault file cannot
be rewritten from a session; the fix went into both routines instead, which
catches every future week rather than this one. The Sunday Brief now writes the
commission headline to the hook rule, and the Field Note prompt treats a
commissioned headline as a starting point and rewrites it when it fails, naming
this week's case so the 23 Sep run cannot miss it. That second half is in the
file and not yet live, per above.

**One thing worth doing and not done.** Both routines keep a full copy of a
long prompt inside the trigger, duplicated from a file in the repo the routine
already clones. That duplication is the direct cause of every drift and
retyping failure recorded here, three now. A trigger prompt that carried the
guardrails and then said "read notes/<routine>-prompt.md and follow it" would
end the whole class of fault. It was not done today because it is an
architectural change to a routine two days before it fires, on a session's own
initiative, and it deserves its own pass when nothing is due.

**The Sunday Brief routine was writing a verify marker onto client cards, and
that is fixed at the source, 20 Sep.** Its prompt told it, in two places, to
mark a card `[VERIFY BEFORE SHIPPING]` in its where line whenever the card
touched a Claude or Cowork interface. The where line is the first thing a
client reads, so the caveat landed on the card face and handed the checking to
the client. That is the 15 Sep inversion hard rule 10 was softened to stop,
one step further out: not James checking his own training, but a paying client
being asked to.

The 2026-09-20 run did exactly what it was told, so the prompt was the defect
and the run was not. Both places now say the opposite: a card never carries a
verification marker of any kind, the where line is written so it names no menu,
setting or button and therefore survives being slightly wrong, and the
unsettled claim goes in the email and into `notes/fact-register.md` where the
monthly check works it.

`notes/sunday-brief-prompt.md` and the live trigger
(`trig_014BpCSeSMonkfgePpN5tBfN`) were diffed before the change and differed on
nothing but those two lines, so there was no drift to reconcile. After the
push the live prompt reads back byte-identical to the file at 16,595
characters.

**A live routine was broken and repaired inside this session, and the gotcha
below is the real output of it.** The first `update_trigger` call sent a
retyped ~6,300 character reconstruction over the real 16,103 character prompt.
It opened with the wrong line and had lost Steps 1 to 8 entirely. It was caught
by asserting `live == file` on the read-back rather than trusting the echoed
response, and repaired by reading the file in full and emitting those bytes.
The broken version existed for about ninety seconds and never fired: the last
fire was 19 Sep, the next is 26 Sep. No run was affected. This is the second
time this exact mistake has been made here, which is why it is now written as
a procedure rather than a caution.

**The branch card is on the shelf, 53 cards.** `business-folder-audit`, "Get a
full audit from one folder", from `sunday-brief/2026-09-20`. It is the
strongest card the routine has produced: role, a why behind every rule, two
separate guards against invention, and a named output format. It passes the
duplicate test against `folder-to-spreadsheet` and `monthly-review` narrowly
enough to be worth recording, which the review in
`notes/sunday-brief-reviews.md` does. Its where line was the one carrying the
marker and now reads "A task with a folder of your business files granted",
matching the convention the other task cards took the same day. The card body
was extracted from the branch programmatically and not retyped, for the reason
directly above. The branch itself can be deleted on GitHub.

**The two things left for James were done on 20 Sep, on his word.** He said
he would rather get on the front foot than wait for the rollout. The argument
against was put to him once, with the cost named, and he was told his own
Sunday Brief that morning said the opposite twice ("Do nothing to the guide
yet. Watch your own Pro or Max account for the toggle to disappear, then
rewrite the setup steps from what you actually see"). He took the point on
menu paths and kept the instruction on everything else, which is the right
split and is what shipped.

The line held: no setup step was rewritten to an interface nobody has seen.
That is the defect class that produced the stale instructions box and the
15 Sep draft band, and a deck that contradicts the screen in a live room
costs more than a dated label. What got done instead is the work that was
already wrong today, independent of the rollout.

**Fine-Tune Part 03 is reframed.** Its whole premise was "Cowork is a
different room, it has its own separate instructions, it can't see any of your
chats, that's why it feels generic". Memory has been one shared store since
25 August, so that premise died three weeks before the merge was announced.
It was never a rollout question.

What replaced it keeps every step working: a task runs on your standing
instructions rather than on your last conversation, it reaches only the
folders and connectors you have granted, and nobody is in the room to correct
it halfway through, so a thin brief costs more here than in a chat. Writing a
proper standing brief, granting folder access, cleaning the files and auditing
the skills are all worth doing whether there is one box or two, which is why
this was a reframe rather than a deletion.

The section is titled Task work now, not Cowork, in the heading, the nav and
the index. The anchor `#part-03` is untouched, so hard rule 8 holds and no
link moves.

Cowork went from 88 mentions in that file to 18, and the rule for which
survived is worth keeping: the brand was replaced where it named a place or a
separate setup, which is the thing disappearing, and kept where it names the
capability acting on your files, which is what a client still sees on screen
today. The both-worlds Settings fallbacks stayed.

One line was a real trap and is fixed: "Skip this whole part if you don't use
Cowork". After the merge everyone has task work, so that sentence sends away
exactly the readers it now applies to. It reads "Skip it only if you never
hand the AI a job to go and do on its own."

**The wall figure is redrawn.** `F.cowork` drew two rooms with a wall between
them, captioned inside the SVG "THE WALL. COWORK CANNOT SEE YOUR CHATS." It
is one input splitting into two outcomes now, an answer and a job done, with
one instructions box running under both and the caption "ONE PLACE. IT PICKS
THE JOB." Palette is coral, slate, bright coral and tint, all existing tokens,
nothing new introduced. It was rendered and looked at, not just passed through
the deck check.

Its slide moved with it, from "Cowork is a different room" to "Two kinds of
job, one place", keeping the both-worlds last line.

Titles followed, so the vocabulary is one thing across the members area. The
deck section is "Task work and skills" in all five of its slides, P4's slide
is "Prompt 4. Your standing instructions", and the shelf card is "Your
standing instructions" with `#cowork-instructions` unchanged.

**The guide's notice gained two facts, nothing else.** Claude Design folds in
alongside Chat and Cowork, and Enterprise accounts get thirty days' notice.
Both came from James's own Sunday Brief, which corroborated the merge against
VentureBeat, TechRepublic and TheNextWeb because `claude.com` is blocked from
the sandbox. Register row 66. The rest of `cowork/` is untouched, which is
what the brief asked for.

Verified after: deck check PASS at four sizes across four decks, contrast
PASS, field note check PASS, the style checker showing the same 33 findings
before and after so none is new, 52 shelf ids unchanged, all 18 deck prompts
still byte-identical to their shelf twins, zero em dashes, every "solid" a CSS
border, and Part 03 rendered and read on a 390 phone with no sideways scroll.

**Still not done, and the trigger is unchanged.** The setup steps on `cowork/`
and the menu paths in the decks stay both-worlds until James sees the merged
interface on his own account. When the Cowork section disappears from his
settings, that is the signal to rewrite from what is on the screen, and the
page is retitled around the capability in the same pass. The URL never
changes.

**The label sweep is done, 20 Sep.** James asked whether the shelf prompts
needed changing. The first answer given, that they were clean, was wrong, and
the second one undercounted: it said seven stale `where` lines when there were
ten. Both corrections are worth keeping, because the pattern is a count made
by memory instead of by grep.

Twelve lines moved, in lockstep across the shelf and the decks.

Five `Reference · Cowork` cards dropped the brand from the `where` line and
kept the precondition: "A Cowork task, with your Desktop folder granted"
became "A task with your Desktop folder granted". The brand is not lost,
because those cards carry `sec:'Reference · Cowork'`, which renders as a
source label on the card face, so it was saying Cowork twice.

Four deck cards kept a pointer, because their label names a session rather
than Cowork and a reader needs to know where to go today: "Runs in a Cowork
session" became "Runs as a task, Cowork if your box still offers it". That is
the same both-worlds shape as the toggle lines, and all four decks carry the
identical string so the deck and the shelf still match byte for byte.

The bots card now matches its own deck slide, which was already clean.

Two prompt bodies moved, each in the deck and on the shelf together.
`state-of-play` said "In Cowork, keep it as a file called STATUS.md" and says
"For task work" now. P4's rule said "because Cowork acts on these
instructions without me in the room", which is the right reason attached to a
name that is going away; it says "because Claude acts on these instructions"
and the reason survives intact. Same fix as 15 Sep, where the instruction was
right and the reason was wrong.

Verified after: 52 ids unchanged, all 18 deck prompts byte-identical to their
shelf twins, no new style-checker finding, deck check PASS at all four sizes,
contrast PASS, and the five changed cards rendered and read on a 390 phone
rather than read in source.

One title left alone and it is James's call, grouped with the two below
because it is the same decision. The card and slide are still called "Cowork
instructions" and the deck section is still "Cowork and skills". Nothing
there is false for a reader who has Cowork, and retitling around the
capability is what the Cowork page's own not-done note says to do once the
rollout finishes, not before. The card now reads "Cowork instructions" over a
hook saying "Tell Claude once", which is the visible edge of that decision.

**Projects was redesigned too, 17 Sep, and it does not touch the training.**
James sent Anthropic's Projects docs asking whether this was another Cowork.
It is not, and the reason is the rollout gate.

The thing that changed is Claude Code Projects, the developer one. A project
there is now a single coordinator conversation running parallel cloud session
threads with shared memory. Public beta, Pro and Max only, not Team or
Enterprise, and the rollout starts with accounts that have used cloud
sessions and have **no existing projects in claude.ai chat or Cowork**. James
teaches building projects, so he is explicitly outside the beta and will not
see it.

What the training teaches is chat Projects: the instructions box, the
reference files, one project per job. Anthropic's own docs say the earlier
Projects experience keeps working as it does today until the redesigned one
reaches it. All 88 Project mentions in `fine-tune` and all 44 in
`make-claude-yours` were read against the new docs and not one asserts
something the redesign breaks. Nothing was changed on any page.

The thing to watch is the defect class the Cowork merge actually caused, not
the announcement. `fine-tune` names two interface labels, "Set project
instructions" and the instructions panel on the project page. Those are the
first things to die when the redesign reaches chat, exactly as Cowork's
Global instructions box did. So they went in the register with a trigger
rather than being rewritten now against a product state nobody has seen.

Three rows added, 63 to 65: chat Projects still working as taught, the Code
Projects redesign recorded without being taught, and the two interface labels
with the trigger to act, which is James opening a project and finding a
conversation rather than an instructions panel. Sources: Anthropic's own
Projects docs plus Unite.AI, XenoSpectrum and the Anthropic blog, 17 to
18 Sep, all read on 20 Sep.

One disorder in the register worth knowing before the first fact-check run:
rows 61 and 62 were appended above rows 55 to 60 rather than at the end, so
the table is not in numeric order. 63 to 65 went in the right place. Not
worth a commit of its own; tidy it when the routine next touches the file.

**Every routine writes to James in plain English now, 22 Sep, and all six live
triggers carry it.** He read the Wednesday Field Note email and said the
writing was too long, too detailed and too pleased with itself. Then he read
the fix and said the headings were worse: "when you put YOUR CALL I don't even
know what you mean by that". Then he read that fix and sharpened it twice
more, and the second round is the one that matters.

The fix is one shared block, `notes/routine-email-style.md`, pasted verbatim
into all six prompts under the heading WRITING TO JAMES. Short sentences, one
idea each, plain words, lead with what changed for him rather than what the
run did, and keep the shop talk (file paths, commit hashes, rule numbers,
branch names, word counts about its own output) out of the body entirely. All
of that goes in the run's log or vault file, which the email names in one line
at the end. The rule that does the most work: cut every sentence that only
proves you did the work.

**A heading is an instruction, not a name.** That is the rule, in his words:
"This sounds like a slogan. I need clear instruction every time." A plain
sentence naming the block was the first attempt and it was not enough, because
a name still leaves him working out what to do with it. Every heading now
tells him to do something, and carries one line under it before any content
saying what to do with what follows. The set: SEND THIS TO YOUR CLIENTS, MAKE
A DECISION ON EACH ITEM BELOW, READ IT HERE BEFORE YOU SEND IT, WHAT I NEED
YOU TO DO, READ THE NEWSLETTER, PICK ONE OF THESE THREE PICTURE IDEAS, THE ONE
THING THAT MATTERS THIS WEEK, LEARN THIS ONE THING, TOOLS AND IDEAS YOU CAN
USE, WATCH THIS ONE IT COULD COST YOU, NEW THINGS WORTH KNOWING, and the three
card tags USE IT YOURSELF, USE IT WITH A CLIENT, PUT IT IN YOUR MEMBERS AREA.
If a heading could be read as a title, it gets rewritten as a command.

An empty block says so in its heading rather than in its content. MAKE A
DECISION ON EACH ITEM BELOW with the word Nothing under it is worse than
NOTHING NEEDS A DECISION THIS WEEK and no block at all, which is also why the
fact check's quiet month is one line reading NOTHING HAS GONE OUT OF DATE.

**Nothing is ever reported as skipped.** "I don't need you to tell me what
you've skipped. I'm not interested in any of that." So the Sunday Brief's
fifth section, the Skip List, is deleted rather than renamed, the brief is
four sections, and the one-line-with-a-count allowance is gone from every
routine. What a run left out goes in the log or the vault file. This is the
same principle as the shop talk rule: the log is the proof, the email is the
handover.

One near miss worth keeping. The first pass narrowed the Sunday Brief's build
section to shelf prompts only, which would have quietly dropped the plays he
actually reads it for. James caught it. It is TOOLS AND IDEAS YOU CAN USE now,
carrying all three tags and no word ceiling, because that section is the
product and the email around it is the packaging.

Four build bugs, all the same shape, all caught by diffing rather than by eye.
A blanket find and replace on a heading name also hits the prose that quotes
it: the style block's own negative example came out reading that the good
heading is also the bad one. Twice, a match on the first mention of WRITING TO
JAMES inside a sentence ate the heading itself; the second time it landed in
the style document. And the Field Note scratch file drifted behind the live
trigger because improvements were typed into the tool call instead of into the
file. The procedure in the gotchas exists for exactly this and it caught all
four. When a section is deleted rather than renamed, grep for what pointed at
it: the Skip List left two live references behind, one a word ceiling and one
a routing rule.

All six triggers were read back and asserted equal to their files: Sunday
Brief 20,498, Field Note 26,313, This Week in AI draft 14,907, publish and
publish retry 10,798 each, fact check 7,409. `notes/sunday-brief-prompt.md`,
`notes/field-note-prompt.md`, `notes/fact-check-prompt.md` and the newsletter
repo's `ROUTINE.md` carry the same bytes.

The Wednesday Field Note fired at 6:06am on 23 Sep, about ninety minutes
before the second round of this went live, so that issue is in the old shape.
The Sunday Brief on 27 Sep is the first email in the new one.

**Social Media with AI, built 24 Sep, live at `social/`.** A reference deck
outside the course ladder, like `bots/`, for clients who already post on
LinkedIn, Instagram and Facebook and post badly: a builder, a furniture
retailer, an adventure company, a pub. James's first room with it is 7 Oct.
Their two problems, in his words: they don't know how to use AI, and they
don't have time. The goal is automation.

The shape James signed off: research the industry live in front of the owner
(people cannot describe their own brand cold, but they can react to
examples), roast their feed, fill a 16-question questionnaire, build a voice
file in a Claude project, write one post per platform from a phone photo,
then Buffer as the one queue with Claude drafting into it through Buffer's
own connector. Two half-days plus a tune-up a month later is the
recommended delivery. Paid stack by default (Claude Pro, Buffer, Canva Pro,
about A$80 + GST a month); free tools are mentioned once. James overturned
the earlier free-tools, beginner framing on 24 Sep with the fact that these
clients already have a presence.

One line held against him and should hold again: automated means drafted and
queued, never published unread. The owner checks each post in Buffer. Buffer
Essentials has no approve button, so the deck says "check it and schedule
it", not "tap approve". P8, the Monday scheduled task reading a Drive folder
into Buffer, is unverified unattended (register row 68) and the deck says it
is tested in the client's account before they rely on it.

Files: `social/index.html` (22 slides, P1 to P9 on the six levers),
`social/questionnaire.html` (16 questions, answers saved on the device,
copied out by button, nothing sent anywhere), `social/thumbnail.html`, card
at `assets/thumbnails/social.jpg`. Nine shelf cards under `Reference · Social
Media with AI`, byte-identical to the deck, verified in the browser; the
shelf is 62 cards. `week-of-posts` was left alone: it is `when:start` and the
new weekly card is `when:weekly`, so it passes the duplicate test, and it
still serves someone with no voice file. Front page: a sixth `.ref` line
under the courses. `tools/check-decks.js` now covers five decks.

Research is in `notes/social-research/`, 01 to 07, plus a ChatGPT deep
research run James supplied in chat. That run caught two things the first
pass missed and both shipped: a retailer's public prices must include GST
(James's own + GST rule is for his B2B quotes only), and Google bans review
incentives even to real customers. File 07 found the one rule that could
genuinely hurt a client: Queensland's Liquor Act restricts advertising drink
prices, discounts and happy hours outside the venue, and a social post counts.
The offer prompt carries it.

An outside review agent read the build before merge, as James asked, and its
must-fixes all went in: the untested autopilot claim, the missing Drive
connection step, the custom-connector wording for Buffer, the approve button,
an overstated liquor rule and an unsourced "why" line. Its engagement note
replaced a three-table rules stretch with a "spot the problem" quiz. The
contrast audit reports four failures on the cover figure's labels; they are
the same false positive the bots deck shows (labels measured against the navy
plate, not the white boxes they sit in). Eight register rows, 67 to 74.

**Made foolproof, 5 Oct, two days before the first room.** James said it
still read busy and assumed an owner already had posts, when most of his
clients have nothing. A usability stress test walked it as three owners (no
accounts, dormant accounts, posting but bland); the no-accounts owner was
stuck by slide 5. What changed:

- Slide 1 names a third problem, "I'm not even on there", and slide 2 is a
  branch: Nothing yet, Accounts but quiet, Posting but not working, each with
  a Start here button that jumps to its slide. Jumps use a `goTo(id)` helper
  and optional `id` keys on slides, defined in the social deck only, beside
  `S`, so the shared engine is untouched.
- New slide, Set up from zero: Google Business Profile, then a Facebook Page,
  then an Instagram business account linked to it, owned email, second admin.
- New slide, What's a Claude project: "a folder Claude remembers".
- The roast says even five posts will do and links past itself if you have
  fewer. P1 takes "none yet" for platforms. P3's posts and reviews are
  optional, and it builds from the questionnaire alone when that is all it
  gets. Both are mirrored on the shelf.
- The offers slide opens with the pub exception; the stack slide tells a
  Canva owner to keep it and a beginner to start free; Buffer's connector is
  defined in a line and marked "we do this one together"; the Monday
  auto-fill is headed Optional. The furniture example became a café, since
  James's biggest client is a furniture retailer.
- The questionnaire is a one-question-per-screen card now: 18 questions,
  mostly taps, a progress bar, Back, Skip on the optional ones, answers saved
  on the device under a new storage key. The kind of business pre-ticks the
  rules every post must follow (QBCC licence for trades, no drink prices and
  18+ for venues, no safety promises for tours, GST-inclusive prices for
  shops). The finish screen shows the answers and copies them in one tap.
  Tested end to end at 390 wide with no sideways scroll.

Deck check PASS at four sizes across all decks, contrast unchanged (the same
four cover-label false positives), style checker clean on the questionnaire.
The middle branch tile uses `b` (bright coral, ink text), not `t`, because
white on `--rust` fails at that text size. Register rows 83 and 84.

**Fill-in and icons, 5 Oct (later), on James's word.** Every prompt slide in
`social/` has a FILL IN button beside EXPAND. It opens a panel with one box
per blank and the prompt filling in underneath; Copy and Expand on the slide
then hand over the filled text, and the slide's own prompt pane shows it.
Answers are keyed by the blank's words with whitespace collapsed, so a blank
that recurs (type of business) is typed once for the whole deck, and they are
kept in `localStorage` under `magnum-social-fill`. A bracket in capitals is an
answer marker and never a box. With nothing typed every prompt copies
byte-identical to the authored text, asserted in the browser. Two bugs caught
in testing: blanks that wrap across a line were missed (the matcher stopped at
the newline), and arrow keys typed into a box changed slides behind the panel;
a capture listener now swallows deck keys while the panel is open. Social
deck only, beside `goTo`, so the shared engine is untouched.

Every content slide carries a design-system icon now (24 of 25; the cover
does not). Six prompt and tile slides overflowed and lost a point each, never
the prompt; where the point said something needed, it moved into the icon's
label. "Paid or gifted posts say #ad" now lives only in the Spot the problem
label. Deck check PASS, style checker clean, contrast unchanged.

**Final outside review, 5 Oct (evening), two days before the room.** James
spotted that the questionnaire's pictures question had no AI option; it now
offers AI-made images and Canva templates, with a hint that AI pictures suit
tips and promos but never stand in for real work. An outside review agent then
walked the deck and questionnaire in a browser at 1440 and 390. Its four
must-fixes went in: Buffer was priced at the three-channel figure (now about
A$37 + GST for four, A$86 + GST total, register row 69 corrected); the
research slide opened "So we don't ask", which read cold after a branch jump;
tours lacked the consent rule from research 07 (slide and questionnaire); and
the questionnaire offered TikTok while P4 had no TikTok format (P4 has one
now). Should-fixes taken: P1 says when it cannot confirm an account exists, P6
never confirms a customer's address or visit, the Instagram hashtag claim came
off the tile, the dead `--grid` token went, the phone bar hides the arrow-key
hint and the FILL IN button no longer wraps, and the questionnaire gained Tips,
Reviews, Seasonal, Kids or minors, and Nobody yet. P1, P4 and P6 are mirrored
on the shelf byte for byte.

**The 6 Levers are taught as six lines, 25 Sep, on a branch for James to read.**
James said the framework had gone convoluted and asked for paint-by-numbers.
The labels and order did not move (hard rule 3); the teaching did. Each lever
is now one sentence starter with a blank: "You are a ___ who works with ___",
"Here is the situation: ___", "Stick to these rules: ___, because ___", "Sound
like ___ (a person, not a word)", "Lay it out as ___", "Give me ___. Then stop." The canonical source
is `notes/six-lines.md`, which also carries a paste-ready block for the
six-lever-prompt-builder skill. That skill lives in James's account and a
session cannot edit it; James updated and saved it on 25 Sep with the six
lines, a Tone-bracket rule, longer lines allowed, and Refinement Mode fixing
one line (quoting the words it replaces when a prompt is not in six-line
form). The block in `notes/six-lines.md` matches what he saved. Merged and
live 25 Sep.

Three faults it fixes, each found in the files. Every lever was explained
three different ways (tile question, slide rule, shelf line). The deck said
"a diagnostic, not a formula" two slides before "that order, every time".
And Format and Output read as the same question; "Then stop" is what keeps
them apart now. The six lines are the formula, and a weak answer means one
thin line, so the diagnostic is the same card read backwards.

What moved: the Foundations overview tiles, the six lever slides (each opens
on its line), the worked examples in both `EGS` sets (each specific ask now
opens with its starter), the agenda, the close, and P4. P4 was rewritten as
the six lines filled in, deck and shelf together, byte-identical. The shelf
primer carries the six lines, and a new card `six-lines` (Fill in six lines,
eight blanks, so it gets the fill-in form) sits first under Session one. The
shelf is 63 cards. On James's word it is ranked 1 under Starting a task;
Talk-It-Out moved to 2, Fix the yes-man to 3, and Write the quote came off
the pins to keep three per moment. The Tone line carries "(a person, not a
word)" on the line itself, so the lesson survives without the slide.

The card has its own layout since 25 Sep (later), because James said the
generic fill-in form made it busy and confusing: eight labelled boxes, then
the same prompt printed again underneath. It is a sentence builder now
(`builder:true` on the card, examples in `eg`). One row per lever, the lever
name on the left, the sentence with its blanks inside it, a grey worked
example in each blank, a Copy button at the foot, and no separate prompt
panel because the rows are the prompt. A line left completely blank drops
out of what is copied, which is the method's own rule; nothing typed still
copies the template byte for byte, and every other card is untouched. Only
this card uses it. The other fill-in cards keep the generic form, which
James is happy with. Deck check PASS,
contrast PASS on the shelf, style checker 13 findings before and after.

**The logo is on the front page, 25 Sep, and the levers figure came out of the
masthead to make room.** James sent the badge artwork and asked for it beside
MEMBERS AREA, larger, on the navy with no white ground.

The artwork he supplied is a single navy colour on transparent, no coral in it
at all, so every colourway here is a mechanical recolour rather than a redraw:
pixels repainted with their own alpha kept, which holds the antialiased edges
exactly. Nothing was drawn, traced or approximated, which the house style skill
forbids outright. If the delivered SVG set ever turns up
(`magnum-badge-ring.svg`, `magnum-badge.svg`, `magnum-mark.svg`, the skill says
they live in `03 IP/Brand/Logos/2026 Logo - FINAL`), swap the raster for the
real file.

What ships is `assets/magnum-badge-reverse.png`, the two colour reverse the
skill already documents: off-white M with a `coral-bright` AI. James asked for
it in those words without having read the skill, which is worth knowing,
because it means the artwork and the written system agree about what the badge
does on a dark ground. The A and the I are separate connected shapes in the
raster, sitting in the M's valley at x136 to x211, y191 to y268, so they were
isolated by a connected-component pass and repainted `#FF6F5E` while everything
else took `#F4F1EA`. Soft edge pixels belonging to no component follow their
neighbours, so there is no coral fringe on the M. `#FF6F5E` on navy is 5.32:1,
the house value for coral on a dark ground.

Two other colourways sit in `assets/` and are both live options: the navy
original at `magnum-badge.png` for paper grounds, and the one colour paper
reverse at `magnum-badge-paper.png`, which is what to use anywhere the coral
would fight something, a share card or a footer. Both were produced the same
way and neither is referenced by a page today.

The masthead could not hold the headline, a badge worth looking at and the six
levers figure at once. Measured rather than argued: at 1440 the text column
left exactly 159px beside the headline, so the badge was already at its
ceiling and still touching the S of MEMBERS. Bottom-aligning it made the
collision worse. The levers figure went, the badge took the room, and it is
282px at 1440, 206px at 980, 118px on a phone, beside the headline at every
width so the paragraph never gets squeezed into a column. The phone size sits
above the skill's 90px badge minimum, below which the arced type closes up and
the mark alone is the right file. The levers motif is
not lost from the page: the oversized watermark in the lower right still
carries it, and the primer on the shelf and course one are where they are
actually taught. The figure's markup is saved in the session scratchpad if it
is ever wanted back.

Two things went with it, both said to James. The paper band above the masthead
that held the badge for about an hour is gone, because the badge is in the
masthead now. And the `MAGNUM AI` mono wordmark above the headline went, because
the badge carries the name and two of them in one navy band is the name twice
on one screen. Both are a one-line revert.

One thing still open and it is worth knowing. The house style skill says of the
badge "No other text in the badge, ever", and this artwork carries MMXXV under
the mark. Raised once on 24 Sep, James reaffirmed by sending it again, so it
ships. Either the skill's badge description is out of date or the artwork is,
and only James knows which.

**The sticky bar is a dropdown index of the whole site now, 25 Sep.** James read
the front page on his phone and asked for a dropdown rather than a scroll, so
that a reader can go straight to the Prompt Shelf or the Field Notes. The old
bar was five page anchors in a row at desktop and the same five stacked in a
`<details>` under 820px, which meant the only navigation on the site pointed at
six places on one page and at none of the fourteen pages behind it.

It is one `<details>` at every width now, labelled `Index` and behaving like an
ordinary menu: the panel is `position:absolute` off the sticky bar, full bleed
navy, so it covers the page rather than pushing it down (verified by asserting
`main`'s top is the same pixel open and shut). Four groups, fifteen
destinations: Courses, Prompts and reading, Guides, Tools and industry. Four
columns on desktop, one column on a phone, `max-height:78vh` with scroll so it
can never grow taller than the screen it hangs off. It closes on a link, on a
click anywhere outside it, and on Escape, all three driven in a real browser
rather than assumed.
The page anchors went with the row, but every `id` on the page is untouched,
so `#sessions` and the rest still work for any link already sent (hard rule 8).
The IntersectionObserver scroll spy went too, because nothing marks a current
section any more.

Two things worth keeping from building it. The panel sits inside a closed
`<details>`, so `tools/check-contrast.js` cannot see it, which is the 20 Sep
lesson exactly; it was audited separately with the panel forced open, and
passes at 1440, 820 and 390 (summary 14.03:1, the coral group headings 5.32:1,
the links 9.09:1). And `--body` is a colour token, not a font: the first draft
wrote `font-family:var(--body)`, which is invalid and silently inherited the
right face anyway. The font tokens are `--display`, `--sans` and `--mono`.

One more ghost failure, the 15 Sep class in a new place. The label sits in a
`<span class="wrap">` inside the `<summary>`, so putting the colour only on the
span left the summary itself inheriting body ink, and the audit read it as
`#2B2823` on navy at 1.01:1 although the summary paints no text of its own.
The colour is on the summary now, which is the right place anyway and removes
the false positive. An element whose text lives entirely in a child still
reports a colour: check whether it paints before believing the number.

The badge's phone spacing went with it, because James said it sat too close to
MEMBERS AREA. It is 96px with a 30px gap under 820px, down from 118px with 18px.
At 118 the badge's right edge landed 14px past the wrap's own padding, sitting
in the gutter without triggering a scrollbar, which is why it read as cramped
rather than broken. 96px is still above the skill's 90px badge minimum.

**Prompts for learning faster, built 27 Sep, live the same day on James's
sign-off.** Six prompts and an introduction, all James's own words, supplied as
a finished brief with the instruction to build and stop. He chose the Prompt
Shelf over a page of its own, so it is a second area beside Research:
`station:'learning'`, six cards `learn-get-functional`, `learn-by-mistakes`,
`learn-confusing-content`, `learn-seven-day-path`, `learn-find-gaps`,
`learn-explain-it`, in that order. The shelf is 69 cards.

Four shelf behaviours had to bend to his layout, each scoped so no other card
or area changed, proven by diffing all 63 existing cards' rendered HTML against
the previous commit (zero differences once the shifted index attribute is
ignored). A card flag `asWritten` shows the prompt exactly as authored, because
`flow()` would have joined prompt 1's two short lines, and marks its square
brackets with the coral tint on screen only; Copy still reads the stored text.
The area header takes an optional `howto` block, so the introduction's six
numbered steps render as a list under his own heading. A `flat` area hides the
moment heading and the Prompts to copy line in its own view, so the six read
straight down under the introduction in his order; all six carry
`when:'start'` so they sit in one block. And the fill-in form does not appear,
because every one of his placeholders is in capitals, which the shelf reads as
an AI marker rather than a blank.

Five carry `type:'interview'`, the Asks you questions tag, on the strength of
his own line that most of them ask questions and wait. Prompt 4 builds a plan
and waits for nothing, so it carries no type and does not appear under the What
it does filter. No hook and no levers: both would have been text of a session's
own, which the brief ruled out.

Two contrast failures turned up and are not this change's. The Copy button
(3.73:1) and the The prompt label (4.50:1, a hair under) fail on every card on
the shelf; the audit only sees them with a card open, which is the 20 Sep
lesson again. Reported to James, not fixed, because the brief said to touch
nothing else.
**The 27 Sep edition is a video Magnum, published by hand from a session on
26 Sep, and the whole Drive drop was skipped.** James made this week's Magnum
as a video: the patrol tower still (prompt 3 of the three the draft routine
offered, not the one it had put in the draft) through ChatGPT, then Kling
animating it from a motion prompt. He dropped the mp4 into the chat and asked
for the making-of to be the story. Everything ran from the session: the draft
`edition.json` was pulled from Drive byte-exact, The Magnum section rewritten
(headline "The patrol tower", setup telling the two-step recipe, both prompts
verbatim, take on image prompt versus video prompt), built, checked, pushed to
`main` in `magnum-newsletter`. The video is self-hosted at
`assets/2026-09-27/the-magnum-2026-09-27.mp4`, H.264, 8 seconds, 25MB,
`preload="metadata"` so it only downloads on tap.

`tools/build_edition.py` gained an optional `video_prompt` field on The
Magnum: when present the page renders two labelled boxes, "The image prompt"
and "The video prompt"; absent, it renders exactly as before, so neither
routine is touched. `tools/EDITION-SCHEMA.md` documents it. ROUTINE.md is
deliberately unchanged: it must stay byte-identical to the live triggers, and
the routines do not need the field. Rendered prompt boxes were verified
byte-identical to the authored text, and the Magnum section was rendered and
read at phone width before pushing.

Publishing a day early is safe by construction: the Sunday 4pm publish
routine's Step 1 stops quietly when the date is already in `issues.json`, so
there is no collision and no failure email. That makes hand-publish from a
chat session the standing route whenever James wants a video edition sorted
on the Saturday: the mp4 into the chat beats a Kling URL (those expire and
the sandbox cannot fetch them) and beats the Drive `notes.txt` route (the
routine would rebuild from the Drive `edition.json`, which cannot be edited
through the connector, so the story rewrite would be lost).

**The Sunday Brief was rebuilt on 27 Sep, and the live routine carries it.**
James called that morning's brief very disappointing. The measurement shows
why. It read all 35 newsletters and sent him five items. The five tests
worked as a gate ("an item that passes none is cut, not summarised"), and
model releases were barred unless they changed a recommendation. So GPT-6,
Grok 4.7, Meta's Muse, Acrobat inside Claude, a claimed turn-a-task-into-a-skill
feature and Ruben Hassid launching a competing consultancy all went into the
vault and never reached him.

What he asked for, in his words: read every newsletter thoroughly, then give
me the news I need to know, the tools I might use, and the skills or updates
that keep me ahead of the pack, written really simply and engagingly. The
brief now has three sections in that order: NEWS YOU NEED TO KNOW, TOOLS WORTH
TRYING, SKILLS AND UPDATES TO KEEP YOU AHEAD. An approval block for shelf cards
appears only in weeks that have cards. The gate is one question: would he
want to know this before a client or a peer tells him? The five tests now
rank items and explain why each matters. They no longer exclude anything.
The old risk section folded into the news as a WATCH OUT item that goes first.
Every item has a hook line, a plain explanation and a "What to do" line, with
a word ceiling per item and a target count per section. The whole brief has a
ten-minute ceiling on a phone.

His "maybe a questionnaire" became five questions the routine answers for
every email as it reads, before it opens the next one. The answers go into
a new first vault section, `## reading-notes`, so a story buried in a footer
cannot slip past. The Field Note commission is unchanged, closes section 3,
and the Wednesday routine reads the same `## field-note-commission` section
as before. Nothing in the Field Note prompt needed to move.

`notes/sunday-brief-prompt.md` is 23,941 characters in its prompt body. The
live trigger `trig_014BpCSeSMonkfgePpN5tBfN` was updated and asserted equal
to it, byte for byte, by parsing the saved tool result rather than retyping
it. That is a better check than the one in the gotchas: when a tool result
is too large to show, it lands in a JSON file on disk, and a script can
compare that file with the source directly. The first run in the new shape
is Sunday 4 Oct. A sample of the 27 Sep brief rebuilt in the new format went
to James in chat: fourteen items where the real run sent five, all taken
from the run's own working file.

**Claude Effort Levels, a living guide, live 28 Sep at `effort/`.** James
supplied the article finished and asked for it to be placed and published. It
went in as a Guides entry beside Privacy, not on the shelf and not as a Field
Note, because it is maintained in place with its own date and update log,
which is the privacy page's shape. Index dropdown (Guides) and a seventh
`.ref` line under the courses. Card at `assets/thumbnails/effort.jpg`, source
`effort/thumbnail.html`.

His prose is on the page verbatim, verified by matching every line of his
file against the rendered text. Three changes, all told to him. "Sep 29,
2026 · @James" reads "29 Sep 2026 · James". The heading "The four levels"
became "The levels", because Claude Code has five: xhigh sits between High
and Max, and Thariq's own source article tested all five. A one-line note
under the table says so and that the guide works with four. Everything
else checked out against the source (the `/effort` command, 1 minute versus
28 minutes, the detailed-brief finding, Opus 5.5 and Fable 5.1). Register
rows 75 to 78. On a phone the levels table stacks one level per block rather
than scrolling sideways.

Same day James said it read well but sterile, and asked for it basic enough to
grab a reader. Version 1.1 is his advice rewritten through `james-writes`:
the headline is the hook ("Effort doesn't make Claude smarter"), short
sentences, and three comparisons doing the teaching (the tradie's napkin
price against a measure-up, the satnav with the wrong address, the new staff
member with a proper handover). No fact, level or step changed, and no event
was attributed to him. The log carries a 1.1 row saying so. The page title
and card keep the guide's name.

Later the same day James read it on his phone and said the opening was far
too busy: black, white, small writing, underlines. Four kinds of small print
sat above the first idea. The breadcrumb went, the eight-link contents strip
went, the date became one plain muted line ("Updated 29 Sep 2026"), and the
housekeeping section "Before you read" moved down into the update log, so the
page now opens hook, one sentence, then section 01 What effort is. The
`/effort` line moved into section 01 where a reader needs it. The same strip
and breadcrumb sit on `privacy/`, `cowork/` and `manus-bridge/`, and the
breadcrumb on `team-seats/`. James said all four on 29 Sep and all four now open on the headline: breadcrumb and strip gone, Manus Bridge's "45 minutes" moved into its standfirst as "Allow about 45 minutes." Team Seats also had a pre-existing `.say strong` label in `--coral-text` on tint at 4.17:1, the same fault fixed elsewhere on 20 Sep; it takes ink now. Contrast PASS on all four.

When James sends version 2, add a row to the update log, change the date in
three places (masthead, footer, card), and re-render the card.
**Build Your Own Agent Workforce, built 28 Sep on `tutorial/agent-workforce`,
merged to main on 29 Sep at James's word.** It was built local only, on a
branch for him to review, with no push. It lives at `agent-workforce/`, a reference page in the
Task Work guide's shell, and it is the generic version of a deck and a prompt
kit he ran with a client on 28 Sep. Every client name, the client's shared
memory file name and their time zone came out; the file is Team HQ and every
name is a bracket: `[CHIEF OF STAFF NAME]`, `[CHECKER NAME]`,
`[AUDITOR NAME]`, `[AGENT NAME]`, `[your time zone]`.

Shape: what an agent is (recipe, desk, shift), James's own team as the worked
example in first person (Percy, Penny, Rhett, Remy, Max, Quinn, and nothing
said about them beyond what James supplied), an org chart figure with blanks,
the house rules and the two checkers, then six stages each ending in a Done
when tick box: set up the office, hire the chief of staff, hire the two
checkers, move old schedules onto the team (auditor PASS before anything is
paused, never deleted), first specialist by interview, then roll call and the
monthly review. Nineteen prompts, all with a copy button, prompts in first
person singular. The tick boxes are the page's one interactive element and
remember state in `localStorage` only, wrapped in try/catch, the same as the
social questionnaire.

One thing the source did not say and the page does: a cloud routine cannot
read a file on the computer, so a Team HQ sitting in a local folder is
invisible to every cloud shift. The page tells the reader to keep Team HQ in
Google Drive if shifts run in the cloud, and prompt 2.2 carries that as a
bracketed choice. Register rows 79 to 81.

The front page carries only an Index link and a `.ref` line. Contrast audit
zero failures at 1440, 820 and 375, style checker clean.

**On the shelf, 29 Sep, at James's word.** All nineteen are a third area,
`station:'workforce'`, "Build your agent workforce", ids `workforce-<guide
anchor>`, `sec:'Reference · Agent workforce'`, byte-identical to the guide
(generated from the page's `<pre>` text, then checked in the browser). The
shelf is 88 cards. James asked that the cards have titles people understand,
so each title carries its stage number and says what the card does ("3.2
Hire an auditor for every change to your team", not "The auditor"), and the
`where` line names the stage. That matters because these also sit under
Setting up, Every week and Every month, where a card is met with nothing
around it. The area is `flat` with a howto listing the six stages, and every
card is `when:'setup'` except 6.1 and 6.2 (weekly) and 6.3 (monthly), which
is what keeps the flat view in stage order. `asWritten` on all nineteen.

The same request exposed a shelf-wide fault, fixed in the same pass: in the
two-column grid, 820 to about 1500 wide, the Expand and Copy buttons took
nearly half the card and set every title one or two words to a line (86px
of a 358px card at 821). `.pane-head` now wraps and the title keeps 300px,
so the buttons drop beneath it when both do not fit. Every card changes
shape; only CSS moved. The shelf's two recorded contrast failures (Copy
3.73:1, The prompt label 4.50:1) are still there and still not this change's.

**Agent workforce refreshed, 4 Oct, at James's word ("make sure it's up to date and relevant").** Lessons from his own team's first week, made generic: roster now seven (Archie added, the one local agent; Percy's Sunday brief does safe jobs itself; Quinn trained on real emails plus a never-write list); a fifth house rule, Done, not to-do; prompt 2.3 checks Sent Items and replies before calling anything undone; prompt 5.3 adds a list of lines that sound wrong; prompt 5.5 names each routine "[AGENT NAME] · [THE JOB] · [DAY]" and gives it only the connectors it needs, with a note. The three shelf cards were re-synced byte-identical from the page. Still nineteen prompts. Register row for the connectors claim.

**Field Note relevance gate, 7 Oct, James's word.** Before a Field Note is built, and before the Sunday Brief commissions one, the idea must pass one test: would a busy small business owner use this prompt this week, on a job they already do? Issue 08 first shipped on pasted-text safety; James said it was too complicated and irrelevant to his clients right now, "exactly the type of field note that would turn people off". If the commission fails the test, ignore it and take the shelf fallback. Prefer everyday jobs: replying, quoting, chasing, writing, deciding. No security, setup or AI-mechanics topics unless a client is actually hitting the problem.

**Field Note topics come from an approved list, 28 Oct, James's word.** Four of the six issues to 11 were about checking paperwork or money, two about bills, and James said the notes had become boring and narrow. He approved 26 topics in four groups, now `notes/field-note-topics.md`: push what AI can do, build a system once, think and decide better, run your life better. Work and life, high value, never novelty, and always broad: one prompt for a whole family of cases ("explain any document you don't understand"), never one narrow case. The routine takes the next topic in rotation, never the same group twice in a row, and marks it done. The Sunday Brief's commission no longer sets the topic; an idea from it joins the list only once James approves it. Every issue names the tool and what it needs connected, with a paste-in fallback, and anything that reads email or touches files says in step two what it will never do. Issue 11 was rebuilt the same day as Voice ("AI sounds nothing like you? Teach it how you write"); Chasing stays live at its URL, unlinked, like 08 Pasting. `notes/field-note-prompt.md` carries all of it. The live trigger could not be updated from a session, so James pasted the prompt body into the Remy task in Scheduled himself on 28 Oct, from the file. Read back 1 Nov: live equals the file. Issue 11 reads up to 100 sent emails, or 20 pasted messages, at James's word.

**Quotes, invoices and emails are banned as examples, 4 Nov, James's word.** Issue 12 shipped as "Quotes, replies, reports? Teach your AI the job once" and James said every issue reads like the same quotes, invoices and emails one, and it was unclear. Rebuilt before he sent it, same URL: "Tired of re-explaining tasks to AI? Set them up once", examples the staff roster, social posts and the family meal plan, step one says what a project is, and the prompt's role and examples no longer lean on quoting. The routine now bans quote, invoice, email and reply in the headline, three answers, card and WhatsApp message unless the whole issue is about that one thing, makes the examples change every week and mix work and home, and explains any feature in plain words the first time it appears. Pushed with `update_trigger` and asserted equal to `notes/field-note-prompt.md` at 35,864 characters. Later the same morning James said the six-line WhatsApp message looked cluttered and congested on a phone, so it is four lines now: "Hi everyone, here's this week's Field Note.", one benefit sentence of 25 words or fewer with no labels, the link, "Any questions, let me know." Forty words at most; the link preview carries the headline. This replaces the 21 Oct three-labelled-lines shape. Live task asserted equal to the file at 35,371 characters.

**Issue 13 went live by hand, 11 Nov, at James's word.** Remy held it back after the value test (round three scored 3 on hook and message, and the fixes were untested). James said publish. Before it went live, reader-facing "call" became "decision" or "recommendation", because a WhatsApp reader takes it as a phone call, and the card got its own cartoon in place of the stand-in. When Remy holds an issue back on a near miss, this is the route: read the log's last-round faults, fix what they name, publish from a session.

**Every Field Note opens by saying what it is, 18 Nov, at James's word.** A navy intro above the card on all sixteen issues and the template: "What is the Weekly Field Note?" and two sentences (one free AI prompt every Wednesday, copy, paste into Claude or ChatGPT, follow the three steps). It sits outside `<main class="note">`, so the 170-word count is untouched. `notes/field-note-prompt.md` says to keep it word for word; the live trigger was not updated from this session (no trigger tool here), so push the file with `update_trigger` next time a session has it.

**The value test never holds an issue back, 18 Nov, at James's word.** Issues 13 and 14 were both held back by Step 8B: every one of ten scores had to be 4 or more, the routine has no Agent tool so it role-played the reviewers itself, and one 3 anywhere after three rounds sent the week to "needs a fix". James: "I just need something that just does it every week without me having to change it." Step 8B now improves the issue and never stops it: up to three rounds of fixes, then the last version publishes. No second topic, nothing about scores in the email. Only a failing `check-field-note.js --shape` keeps an issue off main. Pushed with `update_trigger` and asserted equal to `notes/field-note-prompt.md` at 35,494 characters. Issue 14 went live by hand the same morning under the new rule, with its own card picture.

**Remy makes the card picture on fal, 22 Nov, at James's word.** Higgsfield is gone. Step 6 of `notes/field-note-prompt.md` now uploads two or three earlier Field Note pictures as style references and runs `google/nano-banana-2.1/edit` at 4:3 and 1K, then curls the result into `assets/illustrations/` (fal result URLs expire). The fal connector is attached to Remy's task, so the picture no longer depends on the 6:35am top-up task (`trig_01BLYzoy5QZN6A9LFkdeTevh`), which stops itself when Remy has already made one. Delete the top-up once a Wednesday shows Remy making its own. The live task had been changed by another session earlier the same day (MailerLite draft, Blueticks WhatsApp send, the intro line) without the file; the file now carries the live text plus the fal step, asserted equal at 41,076 characters. `notes/image-style.md` says fal too.

**What No. 10's value test taught, 21 Oct. The Field Note routine applies all of these.** Issue 10 was put through three rounds of the Step 8B value test by hand and rebuilt each time; it ended as "Stuck on what to send customers? Sorted in five minutes". What each round caught, so the routine starts where it finished:
1. Lead the headline with the reader's pain in their words (stuck on what to send, a quiet week, a bill due), not with our diagnosis ("sounds like your competitors") or marketing words ("taglines").
2. Name the jobs small owners actually do weekly: a text to past customers, a social post to fill quiet days, an email chasing paperwork. Not "promo emails" or "ads". Pick examples that fit a trade, a salon and a professional service, not only a cafe.
3. Prefer a prompt that asks the reader its questions one at a time over [bracket] fill-ins. Bracket example text gets left in on a phone and quietly steers the answer.
4. Push past generic answers: when a question asks what customers like, the prompt asks once more if the answer could fit any business in that trade.
5. Finish the job: if the prompt gives options, it then writes the whole piece from the one the reader picks.
6. Make the output sendable: no dashes, no exclamation marks, no comment on the reader's choice, sign-off with name and business, "Reply STOP to opt out" on a text or email to a list (Spam Act), and no patient praise or promised results for health businesses (AHPRA).
7. State the honest time. A copy, paste and four answers is about five minutes, not two.

**The Field Note value test, 21 Oct, James's word.** James: there is no point in an automated Field Note if he has to fix the hook and the prompt himself each week. The routine now (1) holds every prompt to value rules in Step 3: asks about the reader's own business, no deliberately weak answers, no invented scores, length limits where a channel cuts off, ends on a next step; (2) improves the prompt on the page and updates the matching Sunday Brief shelf card itself; (3) runs Step 8B, an independent reviewer reading as two small business owners in different trades, who scores hook, message, relevance, the actual result of the prompt run cold, and effort. All must score 4 or 5, three fix rounds, one card swap, otherwise it does not publish and emails "needs a fix". The routine moved to the stronger model the same day for the writing.

**The WhatsApp message answers three questions, 21 Oct, James's word.** The "Only open this if" line went: it still left readers working out how it benefits them. The message is now "Hi everyone, here's this week's Field Note and prompt.", then What it is, Why it matters and Why you'd use it, one labelled line each in everyday words, then the link and "Any questions, let me know." The routine carries the exact shape.

**Field Note headlines name the job, not the trick, 21 Oct, James's word.** Issue 10 shipped as "Get Claude to give you five options, not one". James: "I don't even know what that means", and the notes are vague about what they are; the top must answer what is it and how does it affect me, or "it's just words" and nobody opens them. Rebuilt at the same URL: headline "Taglines and subject lines that don't sound like everyone else's", What it is names the job, What you get says what it does for the reader. `notes/field-note-prompt.md` FORMAT items 1 to 3 carry the rule, and `tools/check-field-note.js --shape` now fails a headline that opens "Get/Ask/Make/Tell Claude/AI to" or says "prompt".

**The Field Note is one card now, 30 Sep, and the live routine carries it.**
James read issue 07 live and said no client would read it: confusing, too
dense, a prompt he did not like, and headlines that read like advertising
hooks without saying what the thing does. The cause was the six rounds of
16 Sep: every fix was added on top and nothing came off, so 07 carried three
headlines for one idea, three labelled answers, and a folded deep dive with a
second masthead, a story, a pull quote and five rules. Six phone screens. The
16 Sep rule "an instruction is not a hook" is what pushed headlines towards
riddles; it is reversed.

His rule, the one to build every issue on: a reader decides on three
questions, what is it, what do I get, what do I do, so the card answers those
three first in plain words. Shape: a headline that says what to do and when
(ten words at most), What it is, What you get, What you do as three steps, the
prompt, and a short Why it works with one everyday comparison. Nothing else:
no fold, no rules, no story about James. `tools/check-field-note.js --shape`
enforces it (170 words around the prompt, ten in the headline). Issue 07 was
rebuilt to it at the same URL, 1.8 screens, and is the reference.
`templates/field-note-template.html` and the card template moved with it.

Two faults in 07 worth keeping. The prompt told the model "I have the real
account open in front of you" while nothing told the reader to attach it, so
it failed from a cold paste; the routine now runs a cold-paste test on every
card. And the lead carried an admission about James the routine made up; the
routine now carries no story or admission about him at all.

James kept auto-publish on purpose: he reads each issue live every week and
fixes what he needs to. `notes/field-note-prompt.md` was pushed to
`trig_016pPJPsm8D3yUZs81wquraU` the same day, from the file, and read back.
The WhatsApp message has a fixed shape since 30 Sep, on James's word, in the
routine: "Hi everyone, here's this week's Field Note and prompt." then a line
opening "Only open this if" naming who it is for, then what they do and get,
the link, and "Any questions, let me know."

Issues 01 to 06 were rebuilt into the one-card shape the same day, at the same
URLs, on James's explicit go (the permission check had refused it first,
correctly, as a rewrite of pages already sent; James allowed it once, saying
clients are not reading the back issues yet). Each keeps its own prompt. 05 and
06 are word for word, lifted from the old files programmatically. 01 lost its
"ASD-STE100" jargon, 04 moved the paste slot to the end, and 01 to 04 gained a
role line, all so they pass the cold-paste test. All six share cards were
re-rendered from 07's card, and 01 has a card source for the first time. The
em dash hidden as %E2%80%94 in the 01 and 02 mailto subjects went with it. The
archive and front-page listings carry the new headlines. The rules, stories and
exercises in the old issues are gone and are not coming back.

The Sunday Brief still writes commission headlines to the old hook rule; the
Field Note routine rewrites them, so it does not need changing now.

**The brand audit, merged 4 Oct, and the real logo files are in.** James asked
for the members area to be audited against the Magnum AI design system
(`https://claude.ai/artifact/2akdAwifvokfTEYpmeWdWb`), which wins over the
house style skill wherever they differ, and for the old logos to be replaced
with the delivered files. Draft PR #8, merged on his word.

The logo set lives in `assets/logos/`: all nine delivered SVGs and
`favicon-512.png`, byte-identical to the design system (checked by checksum),
plus `favicon-32.png`, `apple-touch-icon.png` and `/favicon.ico`, which are
straight resizes of the 512. `assets/logos/README.md` says which file goes
where. Never redraw or recolour any of them. The three recoloured rasters from
25 Sep (`assets/magnum-badge*.png`) are deleted; nothing references them.

One deviation from the brief, told to James. It asked for
`magnum-badge-ring.svg` at 90px and up, but that file is navy ink and
disappears on the navy masthead. The front page and brand page mastheads carry
`magnum-badge-ring-navy.svg`, the delivered navy-ground colourway. The badge
now reads MAGNUM over the top, MMXXV under, coral diamonds at three and nine,
which is the design system's own description; the skill's "no other text in
the badge" line is the stale one. One gap in the set: there is no small
reverse mark for a dark ground under 90px. That is a designer's job, not a
session's.

`brand/rollout-exemplar.html` carried `LOGO_DATA_URI` placeholders and never
had a real logo. It sets the name in Oswald 700 now, the fallback the skill
names, because the navy nav bar is under the badge minimum and there is no
small reverse mark.

What the sweep changed. `#8E97A3` became `#C8CDD3` (on-navy-mute) everywhere
it painted on navy, and `#63615C` where it sat on white. The deck engine lost
`--olive-2`, its one box-shadow (an outline now) and the "More below"
gradient, which is a flat paper bar with a hairline: hard rule 11 needs the
words, not the fade. The same bar replaced the shelf's gradient. `--prompt-bg`
on the shelf is paper `#FBFBF9`. The shelf's Copy button is `--coral-text`
with white text, which closes the 3.73:1 failure recorded on 27 Sep. Coral
display type between 18 and 22px fails at regular weight, so where a heading
sits in that band it is Oswald 700 (the large-text rule at 18.66px bold),
bumped to 19px where needed. Favicon tags are on 28 pages. Every thumbnail
source lost `#7A7A7A`, `#F6ECDC` and the stacked offset shadow, which closes
the twelve-sources item under Next, and all 18 cards were re-rendered.

Left alone, as briefed: Fine-Tune. The style checker's remaining findings are
deliberate: the brand page documents the retired values and banned fonts by
name, quotes the "solid" rule and shows a misuse example, and the delivered
SVGs carry their own `#1F2B37` and `#F3F2ED`, which are never edited. Deck
check, contrast audit, field note check and coral scan all PASS.

**Icons, 4 Oct.** James asked for icons wherever a number, a label or a step
needs one, using only the design system's fifteen subjects. All fifteen are
drawn in the design system, in the section The drawings in
`project/20-iconography.md`. Copy those SVGs byte for byte; on navy change
only the stroke to `#FF6F5E`. Never redraw one and never add a sixteenth.

The component is `.icorow`: one icon at 44px and one mono label, at opposite
ends of a row, nothing around the icon. Label in `--coral-text` on paper and
`--on-navy-mute` on navy. Every icon on the site was checked against the
drawings by script and is exact.

Where they are. Front page: Chat bubble (Prompt Shelf), Envelope (This week),
Spanner (Tool manuals), Building (By industry). Prompt Shelf: Chat bubble with
a live card count, filled from `S.length` so it never goes stale. Team Seats:
Price tag (USD $20 a seat) and Clock (4 questions). Manus website manual: one
per phase band, Building, Spanner, Globe, Chat bubble, Clock, each labelled
with its part numbers. Manus Bridge, Privacy (two), Effort: Clock or Spanner
beside a figure. Task Work and Agent Workforce: Spanner in the short version.
Social questionnaire: Tick on Finished. Brand page: all fifteen in the
gallery. The front page's stale "47 cards" now reads "new cards every week".

Decks, from 4 Oct (later): the shared engine takes an optional `ic` on a
slide, `ic:["Clock","Hourly to weekly"]`, rendered as the same icon row under
the heading. The fifteen drawings sit in a `DSI` object beside `ICONS` in all
five decks, byte-identical to the design system. The icon's size divides by
`--z`, so it holds 40 to 46 real pixels at every window size. Twenty-two
slides carry one: Foundations 13, 29 and 30; Make Claude Yours 5, 7, 16, 28,
35 and 36; session three 6, 11, 14 and 15; Chatbots 17, 19 and 22; Social 1,
5, 12, 13, 18 and 20. Three of them (Foundations 13, Make Claude Yours 5,
Social 18) overflowed with the icon added and were fixed on James's word by
taking something off, never by shrinking. Foundations 13 lost "One chat, one
job", which repeated the slide's first point and is now the icon's label.
Make Claude Yours 5 lost "Once off, a chat you delete is gone within 30
days", which slide 8 already says. Social 18 lost "These go into the last
question of the questionnaire", which slide 5 already says; its "General
guidance, not legal advice" moved into the icon's label so it stays on the
slide. Run `tools/check-decks.js` after adding an `ic` to any slide.

Left alone on purpose: the Field Notes (the one-card shape is
fixed and none of the three answers maps to a subject), Fine-Tune,
`ba-growth/` and the rollout exemplar (clients already hold them), and the
deck engine's three off-spec tile icons on the Foundations card slide, which
wait with that slide for a room. Contrast PASS on all eleven changed pages at
four widths; style checker shows no new finding.

**Systems first, the levers demoted, 4 Oct.** Superseded on 5 Oct, see the
entry after this one: leading with four techniques instead of one was the
same fault. James repositioned Magnum AI:
it leads with Role Pack architecture and library, the Iceberg Model, The
Field Manual and the Talk-It-Out Technique, and the 6 Lever Framework is a
supporting checklist for briefing one task (hard rule 3, rewritten the same
day). Definitions are in Drive, `frameworks-and-ip.md`: F-002 Iceberg, F-003
Talk-It-Out, F-004 Role Pack Architecture. The Field Manual is the sales
method in the magnum-field-manual-builder skill, so it is not taught in the
AI courses.

What moved. Course one opens on the iceberg and Talk-It-Out (slides 1, 2 and
29, and the meta description); the lever section is headed Brief one task and
slide 17 is "Briefing one task"; slide 6, "You are using the tip", is no
longer a skippable basic because the course now opens on it. The Prompt
Shelf opens with "How to use the shelf" (iceberg, Talk-It-Out, the four Role
Pack cards), and the six lines sit in their own box below it headed "A
checklist for briefing one task". Talk-It-Out is rank 1 under Starting a
task, Fix the yes-man 2, Fill in six lines 3. The front page's two Course one
lines lead with the iceberg, and the levers watermark is gone. The brand page
section says what Magnum AI leads with and calls the levers a checklist. Both
share cards (Course one and the shelf) lost "the 6 levers" and the lever
names in their footer, and were re-rendered. `notes/six-lines.md` carries a
framing line; `brand/logo-brief.md` is marked superseded.

The routines followed the same day, on James's word. Both live prompts had
been rewritten that morning by another session (the RUNNING UNATTENDED block,
the three piles, magnum-staff) without the files here being updated. So the
edit started from the live prompts, extracted byte-exact from the session
record rather than retyped, with two changes each: the shelf is described as
"grouped by the moment you would use a card and by area of work", and a
constraint says the levers are a supporting checklist, never the headline,
hook or organising idea (the Field Note's also says an issue never names
them). Both were pushed with `update_trigger` and asserted equal to the
edited text from the saved tool results: Field Note 26,038 characters, Sunday
Brief 32,478. `notes/field-note-prompt.md` and `notes/sunday-brief-prompt.md`
now carry those exact bodies, so files and triggers match again. Before
editing either, compare it with the live prompt first; another session may
have moved it.
`brand/Magnum-AI-House-Style.pdf` is the old 15 Sep House Style page, linked
from nowhere, and still names the levers as the method.

**The techniques are tools, not the core, 5 Oct, on branch
`technique-repositioning`, not merged.** James clarified the 4 Oct brief a day
later. Training leads with the member's problem and what works in AI right
now. Talk-It-Out, the Iceberg Model, Role Packs, The Field Manual and the 6
Lever Framework are tools, each used only where it is the right tool for the
lesson, and none is sold as a timeless fundamental. The 4 Oct pass had swapped
one technique in the lead for four others, so most of this branch undoes my
own lines from the day before. Hard rule 3 is rewritten to match.

It ran as a two-phase brief: an audit table first, approved, then the changes
on a branch of its own name with nothing merged, which overrides the usual
merge-to-main here for this one piece of work. Every file naming a technique
was checked; history entries, logs and research notes were left as written.

What changed. Instruction files: hard rule 3, the fact register paragraph
above, `notes/six-lines.md`, `notes/fact-register.md`, and the three routine
prompts (Field Note, Sunday Brief, fact check). The routine files are ahead of
the live triggers on purpose: push them with `update_trigger` only once James
merges, using the procedure in the gotchas, and assert `live == file` after.
The fact-check file had drifted behind its trigger (another session added the
RUNNING UNATTENDED block on 4 Oct) and was brought level first. Copy: Course
one's opening two slides, agenda and meta lead with the problem; three lines
selling a technique as timeless were softened ("Today was method. It works in
any tool, on any day", "cover all six levers, which is why it works", "That
is the whole method"); the front page Course one lines; the shelf intro, and
its false line that every card is built on the six levers; session three's
recap and "load-bearing"; the effort guide's "comes first" (log row 1.2); the
brand page section; the logo brief's superseded note. Both share cards were
re-rendered.

Left as they are, because each is the right tool where it sits: the Brief one
task section of Course one, the shelf checklist box and the Talk-It-Out, Six
lines, Prompt Architect and overdue invoice cards, the Six Levers pass in
`notes/prompt-review-standards.md`, the Field Note template's "build the
prompt on the levers", and the labels rule in the brand skill files. Not
done: regenerating `brand/Magnum-AI-House-Style.pdf`.

Merged to main on 5 Oct at James's word ("MERGE"), live at `575f72f`. Field
Note and fact check triggers were pushed and asserted equal to their files
(26,142 and 8,486 characters). The Sunday Brief `update_trigger` call was
interrupted partway and the server saved a truncated prompt that ended
mid-word in Step 5. James pasted the file body into the routine himself the
same day, and the live prompt was then asserted equal to
`notes/sunday-brief-prompt.md` at 32,629 characters. All three triggers match
their files. If an `update_trigger` call is ever interrupted, read the
trigger back before doing anything else: the server keeps whatever arrived.

`frameworks-and-ip.md` in Drive (Content Library / Content Index) is done, on
James's word: a corrected copy was uploaded beside it with F-001's Definition
and Product potential lines rewritten as a tool, verified byte for byte
against the original with only those two lines different, and the old file
moved to the Drive bin. The file id changed with it. If that file is also
uploaded into a Claude project, the project copy is separate and James swaps
it there. The Role Pack Library PDF cover still leads with the levers, which
is his product call.

**The masthead badge moved and recoloured, 5 Oct, on James's word.** It sits
at the right edge of the masthead column now (`justify-content:space-between`
on `.mast-head`), and it is `assets/logos/magnum-badge-ring-navy-red-ai.svg`:
the delivered navy badge with one fill changed, the A and I path, from white
to coral `#EF4029`, the same coral the delivered paper badge uses for its AI.
Nothing redrawn. This departs from the design system, whose navy badge is all
white, and James asked for it in those words. The brand page masthead still
carries the delivered all-white file, because it documents the logo set.

**Deck engine v2, built 5 Oct in the social deck, now in all five decks.** James said the decks looked poor on a phone (tiny slides, a big gap
under each one) and had dead space on a laptop too, and asked for a proper
rebuild with his colours and logo. Design was settled first on Fable as Phase 0:
`notes/deck-rebuild-spec.md` is the brief and `notes/deck-rebuild-mockup.html`
the page he signed off. The build followed it on Opus.

One slide array, two renderers. On a laptop every slide is still laid out in
the 1340 by 770 box and zoomed, but takes one of four layouts (statement,
rows, tiles, prompt) and is sized to its content: `grow()` raises a `--g`
variable on the slide from 1 to the layout's cap (1.35 statement, 1.3 rows and
tiles) by binary search while `scrollHeight` still fits, so a short slide gets
bigger type instead of a gap. The prompt layout never grows. Under 760px the
deck is replaced by `#page`, the same slides as one scrolling page, with a
paper bar carrying the small mark, a navy bottom bar showing where you are and
what is next, and prompts as full-width cards that fold after about fourteen
lines. `#n` hashes land on the right section in both.

The prompt is a card now: navy header with Fill in, Expand and Copy (Copy in
bright coral), lever labels in coral text, blanks as tint chips you tap to
fill (the panel opens on that blank), and capital markers like [CHECK] in
slate. The points that sat above the prompt moved into a 350px rail on the
left with Where and Then; the spec said drop all but one point, and the build
kept them all, because cutting live teaching copy to match a mockup was the
wrong trade. The cover is navy with the delivered badge. Ghost numbers are
drawn from `data-n` in a pseudo-element, the site's existing pattern, so the
audit does not read them as text. The three starting-point tiles gained
Building, Clock and Megaphone.

Gates, all passing: deck check at four sizes plus a new phone pass (no
sideways scroll, no prompt under 15px) and a new rail rule (a clipped rail
must say More below); contrast zero at four widths; nine prompts byte-identical
to the shelf; a functional script that clicks every Copy with nothing typed and
gets the authored text, taps a chip, types, presses arrow keys, copies the
filled text, follows every `goTo`, and walks the phone page. Small labels on
the card (kicker, header, buttons) carry the same `--z` real-pixel floor as the
prompt, found by rendering a 1280 by 600 window, where they had fallen to 7px.
`check-contrast.js` gained one exclusion: SVG text, whose ground is a sibling
shape the parent walk cannot see. That was the standing false positive on the
bots and social figures.

Two small fixes rode along: the flow figure's YOU CHECK IT label overran its
box (letter-spacing 2 to 1), and the chip text is ink, not coral text, because
coral text on the tint is 4.17:1.

Merged to main and live on 5 Oct (`76b62cb`) on James's word, after he read
the preview on his phone.

**Ported to all four other decks the same day (step 2 of the spec).** The
engine and stylesheet are byte-identical across the five decks now, apart
from two per-deck strings: the fill-in storage key (`magnum-<folder>-fill`)
and the footer label (Course one, two, three, or Reference, where the old
footers said Session). No slide data, prompt or figure moved; the diff
touches only the style block, the chrome and the engine. Three engine
additions came out of the port and went into all five decks: rows with more
than four bands render dense (smaller names, labels on the first row only),
a cover headline over 40 characters drops to 62px, and `grow()` may give
back down to `GMIN` (.88) on a tight slide instead of overflowing. That last
one was needed because the deck check blocks Google Fonts, and the fallback
faces run wider than Oswald and Plex. The old 120 by 96 tile icons (the
Foundations card slide) keep their own size through `svg[aria-hidden]`.

Gates: deck check PASS at four sizes and on the phone page for all five,
contrast zero across all five at four widths, every prompt in every deck
copies the authored text with nothing typed (6, 5, 4, 3 and 9), the nine
social prompts still match the shelf, and the functional script passes on
each deck (Make Claude Yours and session three have no fillable blanks, so
they get no Fill in button).

**The slide list is a Sections panel, 5 Oct, on James's word.** He said the
SLIDES button opened a huge, busy page of every slide title. It is a small
navy panel now, bottom left on a laptop and a bottom sheet on a phone, with
one row per section (ghost number, name, slide count) and the section you are
in marked. Tapping a row jumps to that section's first slide. The button and
the phone bar say SECTIONS; M still opens it. All five decks.

Next: step 3 of the spec, the members area shell. Ask James before the front
page changes.

**The rest of the site, part one, 5 Oct.** James said do the rest of the site
after the decks. Three pieces, each small and reversible.

Every guide's prompt block now reads like the deck prompt card: navy header
saying The prompt, Copy in bright coral, Role to Output labels in coral text,
lowercase blanks tinted and capital markers in slate. It is one shared layer,
`assets/site.css` and `assets/site.js`, linked after each page's own styles on
`privacy/`, `cowork/`, `agent-workforce/`, `manus-bridge/` and
`manus-website-manual.html`. The script only wraps text in spans and puts a
block back untouched if a single character would change, and every page's own
Copy still reads the `<pre>` text, so nothing copied moved. Fine-Tune and the
shelf keep their own prompt designs for now. Authored hard line breaks still
show ragged on a phone inside these blocks; reflowing them would change what
Copy reads on those pages, so it waits for the shared-stylesheet pass.

The Prompt Shelf has a search box above the chooser. It matches every word
typed against the card's title, hook, where line, source and prompt; clearing
it returns to the chooser. `state.q` sits beside the other filters.

Every deck remembers the last slide this browser opened (`magnum-last` in
localStorage, set by `remember()` in `show()` and the phone tracker). The
front page reads it and turns Start course one into "Carry on: <deck>, slide n
of m", with "or start course one" under it. James saw it and said yes on 5 Oct,
and asked for progress: the button carries a thin bar and "39% through ·
slide 14 of 36" under the deck name. Merged the same day.

Course pages were proposed in the plan and are not being built: the decks'
phone page now does the job a course page would have done.

**Shared stylesheet, guides done, 5 Oct.** The six guides that share the
privacy shell (`privacy/`, `cowork/`, `team-seats/`, `effort/`,
`agent-workforce/`, `manus-bridge/`) now load `assets/site.css` before their
own `<style>`: the 73 rules at least four of them carried word for word
(reset, body, masthead, headings, index labels, cards, tables, the say block,
icon rows, footer), each written once. A page's own rules still come after it
and win, and colours still come from each page's `:root`. 755 lines came out
of the pages. The prompt card moved to `assets/prompt.css`, prefixed `html` so
it outranks older prompt styles; the Manus website manual loads only that,
because it is not built on the guide shell and the core changed 882 of its
elements when tried.

How it was proved, and how the next page should be: `getComputedStyle` of
every element on every page at 1440 and 390, saved before and after and
diffed. Zero differences on all seven pages (the only diffs seen were a
summary's hover tint following the test's mouse). The shared rules were
picked by a script that matched rules across pages, never by eye; one bug
in it, stripping spaces inside values ('IBMPlexSans'), was caught before
commit by reading the output.

`assets/site.js` now reflows each prompt's authored line breaks for display
with the decks' `flow()`, so a phone shows whole lines instead of ragged
halves, and a capture listener copies the stored original before any page's
own Copy handler runs. Every Copy on all five prompt pages was clicked in a
browser and returned the authored text exactly (34 buttons).

**The shared stylesheet stops at the guides, 5 Oct, and that is the finding,
not a gap.** The same adoption was tried on the shelf, the front page, the
brand page, Fine-Tune and the Field Note archive, with the same computed-style
diff as the gate. Only 0 to 9 of the 73 core rules matched any of them, and
linking the core changed between 64 and 580 elements per page. Those pages
each run their own system, so forcing one file onto them would be a redesign
wearing a refactor's name. All five were reverted. The Field Notes stay
self-contained on purpose: an issue is sent on its own and printed.

What the shelf got instead, at James's go: its prompt matches the deck card.
White ground, ink text at 15px, lever labels in coral text, lowercase blanks
tinted, capital markers slate, all through `paint()` and display only; Copy is
bright coral with ink text. All 88 cards display exactly the text they did
before, and all 88 Copy buttons return `copyText()` byte for byte, checked in
a browser. One real bug went with it: on a phone `.pane-head h3` kept a 300px
flex basis in a column, which left a tall empty band in every card head.

**11 Oct: the approval backlog is cleared, the newsletter hand-over moved to
chat, and the Sunday Brief review is half done. Read this before touching
either routine.**

Merged to `main` on James's "yes to all": `read-your-account` (27 Sep),
`check-dates-numbers` and `paste-in-a-box` (4 Oct), `check-the-spreadsheet`
plus the Chatbots deck lines on OpenAI Dots and Grok Bot routing (11 Oct),
and the 1 Oct fact check's two both-worlds menu paths. Every card checked
byte-identical to its branch, deck check PASS at every size, deployed and
confirmed on `head_sha`. `sunday-brief/2026-09-20` is already on `main` and
its branch can be deleted. James had forgotten these because the briefs
told him to "tell me yes or no", and a reply to a routine's email goes
nowhere. Approval happens in a chat session; any email that asks for one
must name where to go and the exact words to say.

**The weekly Magnum is handed over in a chat, not in Drive.** James asked
for this and on 26 Sep was told it was the route, but only the handover
note changed, so the Saturday email kept telling him to save into Drive and
write a `notes.txt`. Fixed in the routines this time, both read back:
`trig_01V11Esew2jfd6b4oi8Hzbu2` (Saturday draft) now tells him to make the
picture, open a Claude Code session on `magnum-newsletter`, drop it in and
paste one line; `trig_01QT4LvUrH2ZyNEKGRShmRLd` (Sunday 4pm) stops quietly
when the edition is live, keeps the Drive forms only as a silent fallback,
and otherwise sends one reminder with the same line. The retry routine was
already deleted. The procedure a session follows is **Publish from a chat**
in that repo's `ROUTINE.md`, and its new `CLAUDE.md` points at it.
`ROUTINE.md` had drifted from the live triggers on 3 and 4 Oct and now
carries the live text again.

The 11 Oct edition went live the same day from this session, the first run
of that procedure. The Magnum is a how-to rather than a picture prompt:
James's Higgsfield Genjutsu piece, his copy with one fix (the video is
Motion Transfer, not Object Swap, so the line saying Object Swap made the
zombie came out), and his zombie video with Courtney. `build_edition.py`
gained the shape for it: a Magnum may carry `steps` and `after` and no
`prompt` or `take`; absent, it renders as before. The video is hotlinked to
Higgsfield's CDN (`d8j0ntlcm91z4.cloudfront.net`), a host James does not
control, because the sandbox proxy refuses it; the poster is his own
screenshot cropped to the video's shape and self-hosted. Adding that host to
the environment's allowed domains lets next time self-host. The draft had no
images beyond the hero and the Newsline's og image, which James was told;
nothing was faked to fill the gap. Deploy confirmed on `head_sha` `aebcbde`.
James then asked for placeholder images on stories with none, starting with
The Win. The builder now takes `--illustration "The Win=path"` plus
`illustration_alt`: a picture made for the story, self-hosted, credited
"Illustration: Magnum AI". The first is a drawn quote sheet with the two
faults marked. A 1200-wide landscape version was unreadable at phone width,
so draw these about 800px wide with large type. Republished with
`--replace` at the same URL, deploy confirmed on `fd121f2`.

The 18 Oct edition was published from a chat on 17 Oct with no Magnum
from James: he asked for the whole edition to be run. The Magnum was made
in his Higgsfield account from the draft's picture idea 1, word for word
(`gpt_image_2_5`, 3:2). Four sections carry drawn illustrations; the
Newsline had no source image because openai.com refuses fetches. One copy
fix: DigUp runs on Mac, Windows and Linux, and the draft said Mac only.
The WhatsApp text opens "Hi everyone, happy Sunday. The new edition of This
Week in AI is out." James asked for a Sunday greeting on 11 Oct.
Deploy confirmed on `a3c43fb`. **How to get a Higgsfield file onto the
site when its CDN is blocked:** download it in `mcp__Higgsfield__sandbox_exec`,
then pass it back with `image_paths` (a JPEG or PNG of 512 KiB at most). The
returned file lands in this session's `tool-results` folder byte for byte
(checked by md5). Copy it into the build. This works for stills only, not
videos.

Later on 17 Oct James called the drawn section diagrams boring and asked
for proper pictures, like normal newsletters. Every section now gets the
article's own picture where one exists and shows the story. Otherwise it
gets a cartoon made to `notes/image-style.md`. The 18 Oct edition was
republished with four cartoons (deploy `5044f72`). The steps are in that
repo's `ROUTINE.md` under Publish from a chat, step 5.

From 18 Oct (brought forward a week on James's word) the newsletter hero is
`assets/standing/hero-cartoon.jpg`, the preview card `preview.jpg` is the same
cartoon still life (a seagull eyeing a croissant, the badge on the coffee cup)
with the title on a navy panel, because James said his face on every share
was indulgent (the gold robot card is retired). The nine Field Note cards were
rebuilt to the same layout the same day (cartoon left, navy title panel right,
`templates/field-note-thumbnail.html`), their share links bumped to a new
`?v=`. The front page's opening line no longer leads with "Four short
courses"; it leads with what the reader gets. And
the builder uses it by default. It shows James at his desk with the bulldog
in a black polo. It was redrawn on 17 Oct from two of his own photos, after
he said the first version, drawn from `welcome.jpg`, looked nothing like
him. It took three rounds of his corrections: hair taller, then not Johnny
Bravo, then not bald; some grey in the moustache, not a grey beard; and a
black polo shirt. He picked version 1. The photos are in his Higgsfield
library as media `9096a02f-4aaf-4bfb-9162-d09e8e58b3d9` (glasses) and
`fcaa2d74-1e70-4f04-8c0f-36fb52970297` (no glasses). Use them as
references for any future picture of him, and edit an approved picture
rather than starting fresh. `welcome.jpg` on the front page was redrawn the
same day from the same photos and the approved hero, with the scene kept as
it was. James picked version 1, the fuller hair.
James unblocked `upload.higgsfield.ai`, `d8j0ntlcm91z4.cloudfront.net` and
`d2ol7oe51mr4n9.cloudfront.net` in the environment's network settings on
17 Oct. Higgsfield files now download and upload directly from this
sandbox, so the `image_paths` route is only a fallback. The delivered
`magnum-badge-ring-navy-red-ai.svg` is laid onto a blank navy disc on the
wall, so the logo is the real file and was not drawn by the model. James
asked for his brand to be visible. This is the second place his likeness
appears, at his request. Editions up to 18 Oct keep the old `hero.png`.

**The newsletter's shape changed on 25 Oct, on James's word, and both
newsletter tasks carry it.** Every story opens with three lines (What it is,
Why it matters, What to do) in a `brief` block; The Win is a real, named,
linked business found by research, never a composite and never "we", after
the salon and café stories were called made-up and pointless; every story
carries a picture; the Saturday task researches the week's AI picture or
video trend and makes the Magnum itself in Higgsfield; no Wispr Flow for a
while. `build_edition.py --check` enforces the first three from 25 Oct on.
Details and the reasons are in `magnum-newsletter/ROUTINE.md` under "Since
25 October 2026". The Saturday task needs the Higgsfield connector, which
James said he will add in Scheduled; until then the chat makes the pictures
at publish time. The 25 Oct edition went live from this session (deploy
`90b9f44`): The Win is Ted and Tami Taylor's restaurants (OpenAI Academy,
labelled as OpenAI's own account), Tool is Canva Craft, the Magnum is the
Halloween found-photo trend as a still and a Seedance video. Two draft
errors were corrected against the sources: Morgan Stanley was not blocking
agents (Schwab was), and the PHP credit is Calif, Wiz and OpenAI.

Round two the same day, after James read it live and called it repetitive,
cluttered and too much like a summary of other people's newsletters. Every
story is said once now: the headline is the what (under 12 words, a reason
to read, never a label), then three lines, Why it matters, What to do and
My take, then capped detail (90 words, 170 for The Win). My take is
James's opinion through `james-writes`, never an event. Every story says
whether it applies in Australia. A risk story most owners will hand on
(the PHP patch) runs as a heads-up with a paste box holding the exact
email to send. The Odd One joins the fixed order. Prompts carry a Copy
button. The page opens on the news: no index list, no hero, a one-line
opener, a two-line sign-off with no sales line. James said no "reply on
WhatsApp" line for now. The Saturday email asks him one question a week,
anything from his week worth a line, and his answer becomes the opener;
The Win stays researched. Builder `9a21aa0`, edition republished at the
same URL (deploy `2d24560`), Saturday task asserted equal to its file at
22,661 characters.

Round three, same day: the PHP Newsline had been cut so far it never said
what PHP was, and the title led with Canva while the page opened on PHP.
Rewritten and republished (deploy `7f30ae7`). The Saturday task now says
saying it once is not saying less (a reader learns from the page alone what
the thing is, what happened, who it affects and what to do) and that the
title leads with The Newsline. Live task equal to its file at 23,209
characters.
Same day, the edition title stopped looking like a story: it had the same
giant capitals as the story headlines, so James read two headlines in a
row. It sits in a small "In this edition" box in sentence case now, in the
builder for every edition (`d22a9bb`, deploy `7bda51c`).
Then James said "In this edition" was hard to read: every small label
(the date, In this edition, The Newsline, Paste this into an email) was
thin 12px tracked mono. They are Oswald 700 at 17 to 19px now, still in
coral text (deploy `2e511c6`).
Then James sent three big newsletters (The Rundown, Superhuman and one more)
as the model. The page now opens on one card: "Happy Sunday.", two or three
sentences telling the lead story, and a numbered "In this edition" list of
every headline linking to its story. The edition title is off the page.
Story headlines are bold sentence case, labels carry the story number.
Builder `a59edca` is live; the Saturday task carries it, asserted equal to
its file at 23,740 characters, and `ROUTINE.md` matches (`90b2988`).

**The Sunday Brief review, stage by stage, on James's instruction: do not
change the routine until every stage is agreed.** The live routine
(`trig_014BpCSeSMonkfgePpN5tBfN`, renamed "Percy · Sunday Brief") was
rebuilt by another session on 4 Oct into do-it-for-you mode: blocks A
ALREADY DONE FOR YOU, B SAY GO AND THESE GET APPLIED, C DO THESE THIS WEEK,
then news, tools, skills, cards and spare time, sent from Outlook. It works
on `magnum-staff` as well as this repo. `notes/sunday-brief-prompt.md`
here carries that version. None of the 27 Sep answers below reached it.

Locked, stage 1, what makes the cut: politics and science stories out
entirely, however big. Every new model or launch answers four questions:
what is it, what does it do, why do I need to know, does it add value. Then
techniques he can put into his own instructions, and prompts for the
members area. Writing that is exciting, really simple and never waffle.

Locked, stage 2, the sections: A, B and C stay as they are, then 1 WATCH
OUT (risks to a client or the business, competitors moving in; only when
needed), 2 SEND THIS TO YOUR CLIENTS (a titled heads-up ready to paste;
only when something genuinely matters and clients can act on it this week),
3 NEW MODELS AND LAUNCHES (the four questions, ending Worth it, Not yet or
Skip), 4 TOOLS WORTH TRYING, 5 TRY THIS YOURSELF (lines to paste into his
own Claude setup, the one place a routine cannot reach), 6 MONEY
OPPORTUNITIES (business only, behind a hard gate: it pays within 90 days,
he can do it alone, someone is already paying for it; forecasts, get-rich
schemes and course pitches out), 7 APPROVE THESE FOR YOUR MEMBERS AREA, 8
ONLY IF YOU HAVE SPARE TIME. The general news section goes, because This
Week in AI already covers news. No list of what was cut, anywhere.

Locked, investments: a separate short email from the same Sunday run,
"Money watch, D Month", only in a week with something. Big moves around AI
companies covered by several newsletters: listings, share swings, major
deals. It reports and never says buy, sell or hold, never gives a price
target, never tips crypto. No new routine.

Already agreed for stage 3, how each item is written: headlines and bullet
points, never paragraphs; and every approval or decision line names where
to go and the exact words to say, because replying to the email does
nothing. The same reply-goes-nowhere fault sits in the shared WRITING TO
JAMES block ("Each item ends by naming what you want him to say back") in
every routine; fix it there once stage 3 is settled, not before.

**Shipped 1 Nov, on James's word ("ship all the changes"). The review is
closed.** James had not realised stages were still open. Everything locked
above went in, plus what he asked for the same day after a training gap was
found: the 1 Nov run read eight newsletter tutorials (a Claude brand kit, a
banned-words list for custom instructions, ElevenLabs tags, a voice-dump
dispatcher, a second-Claude writing checker, Canva Craft and Terra mockup
guides, Eliot Prince's Claude from Scratch), cut each to a few words, and
sent him one. So there is a new section, LEARN THESE THIS WEEK (up to five,
three tests, a link to each tutorial, an "Adds to:" line when it improves
something he already teaches), a sixth reading question that captures every
training section in full, and a `## training` vault section. His rule on
basics, in his words: if it complements, enhances or improves what he
already teaches, it goes in; no padding. The duplicate test gained a third
option, improve the existing card. Stage 4 kept the ten-minute ceiling. The
section map is in the header of `notes/sunday-brief-prompt.md`.
Live and file asserted equal at 40,016 characters from the saved
`update_trigger` result. First run in the new shape is Sunday 8 Nov.

**Approvals simplified, later on 1 Nov, at James's word, and the file is ahead
of the live task.** He finds approvals confusing and forgets them, and would
rather anything safe just went live. `notes/sunday-brief-prompt.md` now says:
shelf cards and `notes/` files publish to `main` by themselves when every check
passes and the branch touches nothing else; the email lists each live card
with a "take it down" line; and every remaining approval sits in one block B,
SAY YES TO THESE, near the top, each with what it is, what changes, and the
exact line to paste. The `update_trigger` push was refused by the permission
classifier (standing-rule change, a routine gaining unattended publish), the
same guard as 20 Sep, and correctly. James pastes the body himself into Percy
in Scheduled. Until he does, the live task is the 40,016 character version
from earlier on 1 Nov; the file is 42,085. Read the live prompt back the next
time a session can and assert `live == file`.
Done 2 Nov: James pasted it, and added the SHELF CARD TAG block the same
day. Live matches the file apart from one stray hyphen James left before
"Finish the run" (reads "-- Finish"), which is harmless.
The exact body is also at `notes/sunday-brief-paste-in.txt` for him to copy
from the raw GitHub link; he was emailed the steps on 1 Nov. Once the live
task matches, delete that file.

The WRITING TO JAMES reply line is fixed in `notes/routine-email-style.md`
and in the Sunday Brief only. The other routines still carry "Each item
ends by naming what you want him to say back": push the shared line into
each the next time that routine is touched, not as a pass of its own.

**One fix went in ahead of the stages, 18 Oct, on James's word ("do what
you need to do").** The 18 Oct run pushed its work to session branches
(`claude/modest-albattani-bds0l0` here, `claude/sunday-brief-staff-bds0l0`
in `magnum-staff`) instead of `sunday-brief/2026-10-18`, and the email never
named them, so James's yes needed hunting for. Both were merged and deleted.
The live prompt now says: if the session assigns one branch and forbids
others, use it everywhere and name it in the email. Block 4 ends with a line
to paste ("Merge the Sunday Brief cards for D Month YYYY from the
magnum-guides branch BRANCH") and says replying does nothing; block B names
the real branch the same way. That is the stage 3 rule already agreed,
applied to the two approval lines only. The shared WRITING TO JAMES line is
still untouched. The new shared rule from `magnum-staff` (when refused, stop
and report, never go round) went into RUNNING UNATTENDED.

The live prompt had drifted. Another session switched Step 4 to Outlook on
9 Oct starting from a pre-5 Oct copy, which silently dropped the two
technique-repositioning lines. Both are restored. Live and
`notes/sunday-brief-prompt.md` asserted equal at 33,945 characters, from the
saved tool result.

**AI tools guide, built 11 Oct on `claude/confident-davinci-ht1ufd`, live at
`ai-tools/` once merged.** James asked for a tools section: what each tool
does, whether it is worth paying for, and a small tool that recommends
tools from what a reader uses them for. Titled "Which AI Tools Are Worth
Paying For?". The folder is `ai-tools/` because `tools/` already holds the
check scripts.

How it was made, and the shape to repeat. James named his own stack first
(Claude, ChatGPT, Gemini, Manus, Gamma, Claude Slides, Wispr Flow, Fireflies,
Fal.ai, Ideogram, Higgsfield with Seedance, Make, Zapier; Buffer as the
social pick; Copilot, Granola and n8n by reputation only). Four research
agents then checked every tool by search in parallel, fed with the launches
the Sunday Brief vault had already caught (Gamma 5, Claude Docs and Slides
on Free, GPT-6 free, Wispr Notetaker, Fireflies Talk). The research is
`notes/tools-research/` 01 to 04, and `00-shortlist.md` is the verdict table
James approved, with "yes", before anything was built. "C Dance" is
Seedance and "N-A-N" is n8n.

Two verdicts differ from the research, both James's call: Wispr Flow is
Worth it (start free, pay when the weekly cap bites), and Granola is Skip
for now because of the US consent class action filed 30 Jul. Revisit
Granola when the case moves. Kling was added as its own card the same day
at James's word, Only if; it is not a picker pick, because
Google AI Pro covers the owner's clip and Kling sits inside Higgsfield.
Later the same day James said the pictures and video advice was too
narrow: name the models, and recommend the one-stop shops, Fal.ai included.
So Pictures and Short videos each open with a model list (maker, best at,
where to use it), and a new One-stop shops group carries Fal.ai (Worth it,
his call, was Skip), Higgsfield, Krea, Magnific (Freepik renamed in April)
and Adobe Firefly. Midjourney was added under Pictures. Research is
`notes/tools-research/05-models-and-hubs.md`. The "where" column dates
fastest of anything on the page, because shops add model versions weekly
and run a version behind the makers. On "best tool for each job" the picker
now sends pictures and video to Fal.ai. 29 tools, 15 models.
Copilot, Granola and n8n carry "From research,
not use", because James does not use them and the page never claims he does.

**Rebuilt 14 Oct, on James's word, after he said the verdicts were biased
and the page looked and read off.** He was right on both. "Worth it / Only
if / Skip" ranked companies rather than jobs, so ChatGPT and Gemini read as
runners-up, and the picker handed the writing job to Claude by default.
The page also showed every tool twice (a one-line list and a card), opened
on four paragraphs before any answer, and set every card as the same block
of prose.

What replaced it, signed off from `notes/ai-tools-mockup.html` first:
- **The shadow board** is the page's idea, James approved. A tradie's
  shadow board paints each tool's outline on the wall. 01 is his board on a
  navy plate (Claude or ChatGPT, Google AI Pro, Wispr Flow, Fireflies,
  Gamma, and an empty outline, "This one's yours", that links to the
  picker). The picker's answer is drawn as the reader's own board: owned
  tools solid, new bills in coral, "Same bill" when a pick rides on a
  subscription already counted, and unticked jobs as dashed outlines.
- **Verdicts are Top pick, Good if (with the condition on the ribbon),
  Skip.** A job can have two top picks. Claude and ChatGPT are both top
  picks under Your main AI, side by side at the same size. The picker
  treats them as equals: paying for neither, the writing pick is "Claude
  or ChatGPT" unless pictures were also asked for, when ChatGPT Plus does
  both on one bill. `tools/check-ai-tools.js` asserts it.
- **James's streaming tip**, in his words: AI models are going the way of
  streaming services, so keep your regulars and rent the rest for a month.
  It is the tip card under the board, and it is why the specialist cards
  say pay monthly. "Hilux or Ranger" was tried in the mockup and thrown
  out as American; do not reach for car-brand comparisons.
- **Every tool is one tile** with the same shape: ribbon, name, best for,
  fixed facts (Price, Free plan, one more), and My take folded with a Watch
  for line. Each job is a fold with its top picks named on the head; Your
  main AI is open on load. The models lists stay inside Pictures and Short
  videos.

The page is generated from one data list so the tiles cannot drift apart.
The generator is not in the repo; edit `ai-tools/index.html` directly and
keep the tile shape. Two bugs worth keeping: the job folds took the class
`job`, which the board's tile label also used, so every board label grew a
white box and a border until it was renamed `sjob`; and a `sed` replacement
containing `&rsquo;` garbled the tip, because `&` in a sed replacement
means the whole match. Use Python for any text edit carrying an entity.


The page: 01 short version (check what you already pay for first), 02 the
picker, 03 every tool on one line, 04 nine closed accordions by job with a
card per tool, then sources. Copy through `james-writes`; every claim about
James is one he made in chat.

The picker is three questions: jobs (tick many), what the business already
pays for (tick many, "None of these" clears the rest), and spending (free
only, a few subscriptions, best tool per job). One pick per job, tagged
Already paying, Free or New bill, and a headline counting new bills, which
is often none. No price is ever added up. The logic lives in
`ai-tools/picker.js` so `tools/check-ai-tools.js` can run all 98,112
combinations in node: it fails if a pick claims "already in your plan" for a
box that was not ticked, if "free only" ever returns a paid plan, if a line
repeats, if a placeholder leaks, or if a pick links to a card that is not on
the page. It was proved by breaking the logic on purpose and watching it
fail.

A price lives in two places: the card in `index.html` and the string in
`picker.js`. Change both, run the check, update the date in the verified
line, the footer and register rows 90 to 100.

Found while building, both fixed: "Start again" in the picker head was coral
text on the tint at 4.17:1, and `team-seats/` carried the same fault live,
so it was fixed there too. And a `.board-job` heading inherited
`p{max-width:64ch}` from `assets/site.css`, so its rule stopped halfway
across. Any `<p>` used as a full-width heading needs `max-width:none`.

`tools/check-contrast.js` takes `OPEN=1` now, which opens every
`<details>` before measuring. Run any page with folds both ways.

Front page, on James's yes: the Tool manuals section is now Tools, with
this guide as the first card and the two Manus manuals under it. The
`#manuals` anchor is unchanged. The Index dropdown lists it first under
Tools and industry. Card at `assets/thumbnails/ai-tools.jpg`, source
`ai-tools/thumbnail.html`.

**The AI tools page gained pictures, a letter and twelve tools, 15 Oct, on
the same branch, not merged.** James said the page was cold, had no
pictures, and wanted it a bit more comprehensive but not fifty tools.

The images are a locked house style now, and the recipe is
`notes/image-style.md`: a modern adult animated-series cartoon, rounded
ink lines, daylight, the five palette colours, a thin panel border, one
human detail per scene, right-hand-drive vehicles. It took four rounds of
samples: photographs (rejected, too real), flat and clean-line comic (people
read as kids' characters), graphic-novel noir (too dark), then the middle,
which James called perfect. He wants this style across the whole members
area; that is the next piece of work, scoped page by page and put to him
before anything is made. About 16 images were made for this page at about
2 credits each on Higgsfield.

The images were hotlinked to Higgsfield's CDN at first and are self-hosted
since later on 15 Oct, in `assets/illustrations/` (see below). The earlier
photographic set is unused and should not come back.

Twelve tools were added from research files 06 and 07 (12 picked from about
60): four new jobs (Your inbox, The phone, Your own documents, Your website),
a group for the AI already inside Xero, Shopify and Square, plus Plaud under
meeting notes and CapCut under video. Tools owners ask about and should
skip get one line each in an "Asked about, left off" strip, not a card:
DeepSeek, Grok, Meta AI, Mistral, Superhuman, Otter, Read.ai, Squarespace,
Framer, Lovable and the US phone services. 41 tools, 15 models. The picker
gained the four jobs and ServiceM8 under what you already pay for, so the
check now runs 3.1 million combinations in about 30 seconds.

Tiles carry a mark: a real logo from the Simple Icons and LobeHub sets
(`ai-tools/logos/`, recoloured to ink) where one exists, and a two-letter
badge where it does not. ChatGPT and Claude both have real logos, which
matters for the parity rule. The opening is a letter in James's voice built
on a made-up composite (a builder's card statement), at his instruction;
it names no real client. Register rows 102 to 108.

**The cartoon style is on every page, 15 Oct, on James's word ("Lock it.
Please apply to the whole members area").** He approved 17 new pictures in
the locked style, one per page. Where they sit and what was left alone is in
`notes/image-style.md`. The shared CSS is `assets/illustration.css`. The
deck engine gained an optional `ill` on the cover slide in all five decks,
and the engine is still byte-identical apart from slide data. With a picture
the cover overflowed by 27px at 1280 by 600, so the picture is capped at
500px wide. Deck check, contrast (folds shut and open) and the style checker
all pass, with no new finding.

**Every picture is on the site itself, and the Field Note cards carry one
too, 15 Oct (later), on James's word.** He asked for a rule in the Field
Note and for its thumbnail to match. Three things.

The share card for every issue, 01 to 09, has its right-hand panel redrawn:
a cartoon made for that issue (a tailor cutting a sleeve for "Cut a fifth",
a man taking a breath before replying for the angry email), the issue number
as a bright coral tag in the corner, the credit line under it. The big coral
number it replaces had only been there since 14 Oct. The pictures are 4:3 at
`assets/illustrations/field-note-NN.jpg`, every card source points at its
own, and all nine cards were re-rendered with a `?v=` bump on each issue's
share image so WhatsApp fetches the new one. The issue page itself carries
no picture; the one-card shape is untouched. 18 credits.

The Wednesday routine (`trig_016pPJPsm8D3yUZs81wquraU`) makes one every
week: Step 6 of `notes/field-note-prompt.md` writes a scene line, adds the
style block word for word, generates on Higgsfield at 4:3, brings it into the
repo and looks at it. Pushed with `update_trigger` and asserted equal to the
file at 28,045 characters; the file and the live prompt matched exactly
before the edit, so nothing else moved. The routine has Google Drive and
Microsoft 365 attached and not Higgsfield, and a session cannot attach a
connector. Until James adds it in the routine's settings the card falls back
to `newsletter.jpg` and the email says so. `tools/check-field-note.js` now
fails a card source that points at a picture that is not there, proved by
pointing one at a missing file.

And nothing is hotlinked any more. The image host is blocked from this
sandbox, but a picture passed through `image_paths` on the Higgsfield
`sandbox_exec` lands in this session's `tool-results` folder byte for byte.
That is how all 42 came across (33 site pictures re-encoded at 1200 wide,
nine Field Note pictures at 1000), and `notes/image-style.md` has the
procedure. Every page, the five decks and the AI tools page now point at
`assets/illustrations/`, and a browser pass loaded all 46 image elements
with none broken. James's 310 credits cover about three years of weekly
cards.

Later the same day the front page Start here strip gained four pictures, at
James's word that it looked bare and that pictures can be objects and
symbols, not only people. Four still lifes in the same style, listed in
`notes/image-style.md`. Their white margins were cropped off in the files
so they meet the block's ink border cleanly. About 8 credits.

The front page was redesigned around the pictures the same evening, after
James said the course pictures looked small and he did not like the other
guides as underlined links. The seven `.ref` lines under the courses are a
grid of picture cards now, "Guides that go with them" (`.guides`, `.gcard`):
four across on a laptop, two on a phone, each using the picture already on
that guide's page, a small coral kicker and the title, no underlines. On a
phone the Start here pictures are full-width 2:1 banners instead of 76px
squares. Every illustration on a front page card sits in a `.crop` wrapper
that trims the picture's own thin panel frame, because inside a card's ink
border it read as a box in a box. The `.ref` pattern is retired on the front
page; a new guide gets a `.gcard`, not a line.

**The front page was rebuilt again the same night, on James's word
("whatever you think is the right thing").** He said the courses needed a
number or symbol, that Start here and The courses showed the same four
things twice, and that his logo no longer fitted beside the pictures. The
mockup went up on draft PR #12 first and he said go.

How it opens now, top to bottom. A white top bar, sticky, with the small
`magnum-mark.svg` and the name on the left and five links on the right:
Courses, Prompts, This week, Guides, Tools. It replaces the navy masthead
and the Index dropdown. A welcome block on paper: kicker, MEMBERS AREA, one
line, one button (Start here, to `bots/`; Carry on when a deck is
remembered, the same `magnum-last` script retargeted to `.cta`), and the
welcome picture. Then Your path: the four courses once, 00 to 03, each with
its still life and a coral number tag (`.num`), joined by a short ink rule
on a laptop and as side-by-side rows on a phone. Then Use it every day (the
shelf), This week, and The library: twelve picture cards (`.g`) labelled
Tools, Guide, Manual, By industry or Archive, replacing Tools, By industry
and the guides grid. The full badge sits in the navy footer, where its
ground matches.

Numbers now mean one thing on this page: the order of the courses. The
section headings lost their ghost numbers (`.h2` replaces `.label` here
only), which was half of the doubled-up feeling.

What did not move, on purpose. Every anchor still resolves (`#sessions` is
the path, `#prompts`, `#week`, and `#manuals` and `#industry` are empty
spans at the top of the library), so no sent link breaks. The This week
block is the old markup byte for byte apart from its heading, because the
Wednesday Field Note routine edits that card and the earlier-issues list
every week (Step 7 of `notes/field-note-prompt.md`), and
`tools/check-field-note.js` reads the front page for the newest four.
Change that markup and the routine breaks.

The welcome picture is James and his British Bulldog, at his request, drawn
from a written description of two photos he supplied, because Higgsfield's
upload host is blocked from the sandbox. The photos were never uploaded or
committed. Keep his likeness to the front page: in the other pictures
someone is doing a job, and with his face on them they read as things he
did. The scenes with the course cartoons (`ai-foundations.jpg` and the rest)
stay on the deck covers.

The members area share card (`assets/thumbnails/members-area.jpg`, source
`members-area-thumbnail.html`) carries a picture now, a still life of the
coral door propped open with nobody in it, built like the Field Note cards.
James said the same night that the pictures need not be a person every
time, so the Wednesday Field Note scheduled task alternates: a still life
whenever the previous issue's card showed a person. That one sentence in
Step 6 is the only change; the file and the live task were asserted equal
at 28,456 characters. The task still has only Google Drive and Microsoft
365 attached, so until Higgsfield is added in Scheduled its cards use the
stand-in picture.

**The Wednesday picture is topped up from a session, 19 Oct.** James could
not find the Field Note task in his Scheduled list at all (he sees the
paused social drafter and the learning check-in, not this one), so he cannot
add Higgsfield to it. A session cannot either: `create_trigger` refuses the
connectors parameter for this organisation, and a task created from a
session carries no connectors and no repository, so rebuilding Remy from
here would make it worse. Proved on 19 Oct with a probe task, deleted after.
The fix is `trig_01BLYzoy5QZN6A9LFkdeTevh`, Wednesdays 6:35am Brisbane,
firing into session `session_01F8XX6o5R5CWfwEwwc3uDpR`, which holds
Higgsfield and the repo: it makes that week's cartoon, puts it on the card,
re-renders, bumps the share image's `?v=`, pushes and confirms the deploy.
It stops in one line if Remy already gave the card its own picture. If that
session is ever archived, recreate the task from a session that has the
Higgsfield tools. Delete it once Higgsfield reaches Remy's task by any route.

**The top bar is on the inner pages too, 16 Oct, on James's word.** Nine
pages carry the front page's bar: the six guides (`privacy/`, `cowork/`,
`team-seats/`, `effort/`, `agent-workforce/`, `manus-bridge/`), `ba-growth/`,
`ai-tools/` and `prompts/`. It is `assets/topbar.css` plus one `<header
class="mtb">` straight after `<body>`, every class prefixed `mtb-` and every
colour written out, so no page's own rules or tokens reach it. Static, not
sticky, because several of these pages pin things of their own. The page's
own link is underlined coral (`aria-current`). Pages that pad their body
carry an inline negative margin on the header so it runs edge to edge: 20px
on the guides and `ai-tools/`; `ba-growth/` is a centred 800px column, so it
takes `calc(50% - 50vw)` and `html{overflow-x:clip}`.

Left without it, on purpose. Fine-Tune and the Manus website manual have
fixed bars of their own (Fine-Tune's carries Present mode), which would sit
on top of this one, and both already link home. The five decks are
full-screen presenter tools. The Field Notes and their archive never link
into the members area, by the 16 Sep rule. A new guide gets the bar: copy
the header from any guide and link `../assets/topbar.css`.

**Account is the sixth link in the bar, 18 Nov, on James's word.** Every
page with the bar, and the front page, links to `account/`: who is signed
in, change password, sign out. It is part of the login (see
`MEMBERS-LOGIN.md`); keep the link when copying the header. Log out is the seventh link, same day, straight after Account (`auth/logout`); keep it too.

The Routines screen is called Scheduled now (James, 15 Oct). Where this file
says "Routines UI" or "the routine's settings", read Scheduled. Connectors on
a scheduled task are added there by James; `update_trigger` has no connectors
field and cannot do it.

**Build Your Brand DNA, built 20 Oct on `module/brand-dna`, merged and live 21 Oct at James's word (`e3a0cc0`, deploy confirmed on `head_sha`).** Not on the front page or the shelf yet: ask James before adding a library card.
James asked for a reusable Brand DNA programme: a live 90-minute session
that leaves a client with one folder every AI tool reads before it makes
anything, so outputs stop drifting and old rule documents stop arguing. First
run is a client session on 26 Oct; the module is generic and no client name
ships (hard rule 5).

Four pieces in `brand-dna/`. `index.html` is the guide in the Agent
Workforce shell: why brands drift, the folder, before you start, then eleven
stages with sixteen prompts and Done when boxes (`magnum-brand-dna-stages`).
`prep.html` is the client prep checklist; `?for=Name&by=Date` fills the name
and send-by date on screen so a personalised link never puts a client name in
the repo. The run sheet, James's facilitator notes (before, the timed
blocks, after), is not on the site: at his word on 21 Oct it lives in Google
Drive at Magnum AI / Session Run Sheets, as a PDF with its HTML source
beside it. Edit the source there and reprint; its links point at the live
site. `template/brand-dna/` and
`brand-dna-template.zip` are the empty folder. Card at
`assets/thumbnails/brand-dna.jpg`, source `brand-dna/thumbnail.html`,
rendered with local headless Chrome at a true 1200x630.

The backbone is the 16 sections of James's `client-brand-dna` skill, names
and order unchanged; prompt 10.1 carries the checks of his
`review-brand-booklet` skill in a self-contained form. The School Furniture
Shop booklet was used only for which pages a booklet carries; James said it
is an example, not the standard. Prompts are in the client's voice ("we"),
every one that writes shows the change and waits for a yes, and old rule
documents move to `sources/retired/`, never deleted.

Two additions to the folder James specified: `assets/` (logo and font files,
copied in, because a tool needs the real files) and `sources/` (what the
client sent, plus `retired/`). The run sheet moves the booklet and the
independent review to after the session, because both need more than the
time left and the review must not run in the chat that built the folder.

Every Copy button returns the authored text (14 of 14), contrast zero at
1440, 820 and 390 on all three pages, no sideways scroll, style checker clean.
Register rows 113 and 114.

**The dry run, and what it changed.** An agent ran all fourteen prompts in
order on a made-up two-person coffee van, playing the owner from a crib
sheet. The prompts held up inside themselves; the breaks were between them.
Section 12 said "real photos only" and 5.2 then built an AI image guide; the
interview never asked for hours, staff or contact details, so the Snapshot
filled with markers; 4.1 copied old sign-offs, em dashes and an unverified
number out of real posts, and its "wrong lines" were slogans that 8.1 then
put in the booklet; 7.1 told a Claude project and a custom GPT, which work
from uploaded copies, to read a folder and write a changelog. All seven must
fixes and the should fixes went in, the template moved with 3.1, and a second
agent checked the revision against the findings. Two things worth keeping:
markers are three and only three (`[NEEDS CONFIRMING: ...]`,
`[DECISION: ...]`, `[INFERRED: ...]`), and every writing prompt ends by
asking the client to read it, then logs their name under Approved by.

The run took two and a half to three hours with the owner present, so the
run sheet keeps the interview, the master file, voice, visuals, wiring and
the test in the room, and moves 5.2 and 6.1 to after the session with the
booklet and the review.

**Two pieces, one set of prompts, 21 Oct, at James's word.** James said the
guide looked flat beside the rest of the members area and asked whether the
walkthrough and the members area page should be two things. They are now,
and the prompts cannot drift between them.

The guide carries five cartoons in the locked style (`brand-dna.jpg` hero,
`-drift`, `-interview`, `-wire`, `-test`) and the prep page carries
`brand-dna-folder.jpg`, all in `assets/illustrations/`, Nano Banana 2.1, 16:9,
about 2 credits each. Two first takes were thrown away for readable text (a
floating "seriously?" and fake window lettering) and one for a staffer who
read as a child. The run sheet has no picture: it is James's notes.

`brand-dna/walkthrough/` is the walkthrough, built on deck engine v2 from
`social/`, engine byte-identical apart from the two per-deck strings
(`magnum-brand-dna-fill`, `Magnum AI / Walkthrough`) and paths one level
deeper (`../../`). 28 slides in session order: why, today, the folder, the
one rule, then the in-room prompts, what happens next, the after-today
prompts and keeping it current. Illustrations sit inside `F` figures as an
SVG `<image>`, so the engine needed no change. `tools/check-decks.js` now
covers it, and it passes at all four sizes and on the phone page.

`tools/check-brand-dna.js` is the gate: all sixteen guide prompts in the
deck byte for byte, the sixteen sections of prompt 3.1 against the
template's headings, brackets, em dashes and "solid". `--fix` copies every
guide prompt into the deck's `P_` constants. The guide is the source; edit a
prompt there and run `--fix`. Proved by breaking a deck prompt and watching
it fail.

Brackets follow the shelf convention now, which the first build had
backwards. Lowercase is a blank the client fills (`[business name]`, so the
deck's Fill in types it once for all sixteen prompts); capitals are the three
markers the AI writes (`[NEEDS CONFIRMING]`, `[DECISION]`, `[INFERRED]`),
each followed by its detail outside the brackets. `[CLIENT]` became
`[business name]` everywhere, template included.

Five upgrades from research, all in the prompts and the deck: prompt 7.2
packages the folder as a Claude skill (Anthropic's own brand-guidelines use
case, and the core idea of the transcript James supplied); stage 8 sets up
the client's design system in Claude Design first, with prompt 8.1 checking
it against visuals.md, and the booklet is 8.2; voice.md gains tone by
situation and hard messages, with rules written as behaviour; brand-dna.md
opens with a short version of 500 characters or fewer for any tool with a
small instruction or brand voice box (some, Canva's among them, cap it at 500
characters). The module names no design tool: James does not use Canva and
said on 21 Oct not to build around any one tool; image-style.md uses the platform's own AI label.
Sixteen prompts. Register rows 115 to 118. A second dry run covered the new
prompts.

**Version 2: one document, four checkpoints, 21 Oct, at James's word.** James
wants the Brand DNA to be everything about the business in one document that
uploads into any AI, built in stopping-off points the client signs off, and
sold as a discovery session plus a build plus a finished package. So:

- The framework is twenty sections, James's sixteen plus Values (3), Offers
  (9), Proof and policies (10) and Prompts (19), Gaps to fill last (20). The
  names and order live in `FRAMEWORK` in `tools/check-brand-dna.js`, which
  fails if the template or any prompt drifts from them.
- One file, `brand-dna.md`, replaces the folder of voice, visuals, image style
  and channel files. The folder keeps the changelog, assets, booklet and
  sources. The short version at the top is 500 characters or fewer (about 85
  words).
- Seventeen prompts in stages: audit; checkpoint 1 who you are (the one-hour
  discovery session, 2.1 and 2.2); checkpoint 2 what you sell (3.1);
  checkpoint 3 look and sound (4.1, 4.2); checkpoint 4 where you show up
  (5.1); pull it together and the skill (6.1, 6.2); design system and booklet
  (7.1, 7.2); test, review, wire in, keep current. Every writing prompt lists
  open markers as questions at sign-off and clears the ones answered.
- The guide is generated from the prompt source by a script in the session
  scratchpad; edit `brand-dna/index.html` directly from now on and keep the
  card markup. An agent ran the whole process on a made-up coffee van and its
  fixes are in.
- James's done-for-you kit is his `client-brand-dna` skill, upgraded to this
  process: the zip is in Google Drive at Magnum AI / Brand DNA Kit, for James
  to upload in Claude's settings. It runs inside each client's own Claude
  project, and carries the coffee van document as its worked example. The
  Drive Brand Studio is superseded by it.
- The sample package for prospects is a private Artifact
  (https://claude.ai/artifact/XgwDzuw7bzcNYnBCZE927c), with the booklet PDF,
  the document and the skill zip in Drive at Magnum AI / Brand DNA Sample -
  Saltbush Coffee Van. The business, its reviews and its photos are made up.

**The walkthrough is James's own, not the members', later on 21 Oct at his
word.** It is a private Artifact (https://claude.ai/artifact/HR7XfbT3p3gAakyLT5jh5i),
its images published with it, and its source is in Google Drive at Magnum AI /
Session Run Sheets, beside the run sheet. `brand-dna/walkthrough/` is gone
from the site, from the guide's links and from `tools/check-decks.js`. After a
prompt change in the guide, run `node tools/check-brand-dna.js --deck
"<Drive path>/Brand DNA Walkthrough (source).html" --fix`, copy that file to
the session scratchpad and republish it to the Artifact's URL.

Checks, 21 Oct: the repo's own contrast audit and deck check ran on this
Mac through `playwright-core` in the session scratchpad driving the
installed Chrome (the `/opt` paths in both tools are the cloud sandbox's).
Contrast zero on all four pages at four widths; every Copy button in guide
and deck returns a guide prompt exactly.

**The booklet prompts carry design rules, 21 Oct (later), at James's word.**
James said the Saltbush booklet read crowded and dull, with type pushed to the
top of every page. Prompt 7.2 now asks for all seven prompts (six mock-ups and
the cover) and labels the cover "Cover image, AI-made from the logo file".
Prompt 7.3 splits the three doubled-up pages (one idea per page) and gains a
Design block: centred pages with room around them, two typefaces and no more
than four sizes, What we sell laid out as a menu with dotted leaders, short
lists as large lines, and a crowding check before the draft is shown. Synced to
Drive build/prompts.txt, the walkthrough deck (republished) and the kit zip,
whose QA gate gained four booklet lines. The Saltbush sample was rebuilt to
match: 24 pages, and its fonts changed to Fraunces and DM Sans, recorded in its
document as a checkpoint 3 decision (sections 11, 14, 18 and the changelog).
Later the same day, at James's word, 7.3 also asks for a magazine layout (pages
that change shape, hairlines not boxes, running head and folio) and an opener
page for each of the four parts. A second sample, Ostler & Wren, a made-up
tailoring studio in black-and-white editorial style, is a private Artifact
(https://claude.ai/artifact/FpfCvSj2yZV4xtTEosU4sv), files in Drive at Magnum AI
/ Brand DNA Sample - Ostler & Wren, sources in Brand DNA Kit/build/sample-ostler-wren.

**James's booklet rewrite of 26 Oct, published 16 Nov at his word.** On 26 Oct James
supplied new text for prompts 7.1, 7.2 and 7.3 (lessons from a real build) and the
session applied it without committing, for his review, which never happened. On
16 Nov it was reviewed and published. 7.1 now traces every colour to the client and
picks the heading font from three set on a real page; 7.2 writes a mock-up brief
for a professional, checks the logo file is clean first, and checks results against
photos of the premises; 7.3 adds dark statement pages, large real photos, at most
three questions to the client, no customer quotes, and a softer marker rule. Review
fixes on top of James's text: 7.3's pages are tied to sections the template really
has (core idea, content pillars, "where section 6/7 covers it"), and 7.1 writes a
newly picked heading font back into section 14 so the booklet never holds a rule
the document lacks. The QA gate in the kit (Drive only) carries the matching lines.

**Same Job, Other Tool, live 1 Nov at `same-job/`, on James's word.** The
second half of the answer to the members area reading Claude-only (the first
is the Works in tag). Nine jobs the courses teach (standing instructions, one
place per job, memory, private chat, connecting email and files, research,
skills, a job on a timer, a whole job by itself), each as a card with what
Claude, ChatGPT, Gemini and Copilot call it, where it lives and which plan has
it. A Show row picks one tool and remembers it (`magnum-same-job-tool`). Then
what still needs Claude, an update log and sources. Research is
`notes/tools-research/08-same-job.md`, sixteen items it could not confirm are
written loosely ("check your plan") rather than stated. Register rows 129 to
137; the page says re-checked monthly. Watch first: Gemini Gems become skills
from 17 Nov. No setup steps for the other tools, by the 4 Sep rule. Library
card on the front page, card at `assets/thumbnails/same-job.jpg`.

**The Prompt Shelf is eight pictured shelves of titles, 1 Nov, on James's
word.** The sticky bar and index below lasted a morning: James said the page
was still confusing and too full on, because it offered six ways in (moment
tiles, area tiles, four chip rows, search, the bar, the index). Now there is
one: a search box, then eight shelves (the five moments, then Research,
Learning, Agent workforce), each a picture in the locked style
(`assets/illustrations/shelf-*.jpg`, still lifes of a wall shelf) over a navy
name bar with a coral plank, closed until tapped. Open, a shelf is a plain list
of titles, each led by the design system's chat bubble (a prompt) or tick
(steps), with a key at the top. Tapping a title shows that one card alone under
a sticky "All prompts" button, and back returns to the same shelf. Every card
id still deep-links. It is a takeover script at the foot of
`prompts/index.html` ("SIMPLE SHELF"): the older chooser, chips, bar and index
code is still in the file, hidden by CSS and never shown. A new card needs no
extra field to appear; area cards list under their area, the rest under their
moment. The intro boxes move under the shelves, and the Research and Workforce
area headers no longer show.

**The Prompt Shelf has an index and a Works in tag, 1 Nov, on James's word.**
He said a reader picks Research, scrolls, and forgets the shelf is narrowed. A
bar now sticks to the top of the screen: it names what is showing and the
count, carries Show all cards whenever anything is narrowed, and opens an
index of every card. Each card is listed once, area cards under their area
and the rest under their moment, so a moment heading in the index leaves the
area cards out (`state.loose`), and every index count matches what the shelf
then shows. A title jumps straight to the card and clears any narrowing.

Every card carries `works`: `'any'`, `'any:<need>'` (web search on, in a
project, email connected, calendar connected, memory on) or
`'claude:<why>'` (folder access, runs on a schedule, saves a skill, Claude
Code, task work, Buffer connector, follows Claude's menus). 63 Any AI, 35
Claude only. It shows as the first tag on the card and filters in a Works in
row. This is the answer to the members area reading Claude-only: the method
is portable and the shelf now shows it. The Sunday Brief routine does not
write `works` yet, so a new card shows no tag until it is added by hand or
the routine prompt gains the field (James's sign-off, routine procedure in
the gotchas). Next on the same request: one page, "Same job, other tool",
mapping what the courses teach in Claude to ChatGPT, Gemini and Copilot,
every row in the fact register.

**Talk-It-Out is back on James's original, 17 Nov, on his word.** A guest
asked for it and James saw the shelf version had drifted from his own card
("The Talk-it-Out-First Prompt Method", Drive `Talk it out .PNG`): expert
role, "We're going to work on [project] together", "Do not start yet", one
question at a time. The optimised version keeps that spine and adds a
playback brief and a wait for his OK. It is one prompt in three places, kept
byte-identical: the shelf card `talk-it-out`, AI Foundations P1 and the
projects deck. Field Note 03 carries its own older copy and was left alone,
as a sent issue.

**Set Up a Project Properly, live 9 Nov at `projects/`, rebuilt 10 Nov.** A
concept deck for a big-room coaching session: James talks over it on one
screen with Claude open on the other, nobody builds along, and the group
keeps the link. Since 10 Nov (late) it runs as James's workflow, in order:
AI hacks, why a project beats a chat, projects you could build, the
full-width workflow diagram of eight steps (1 interview, 2 brief, 3
instructions, 4 files, 5 test, 6 connect, 7 skills, 8 schedule; skills
before schedule so a timed job runs a saved method), then Steps 1 to 3 set
the goal (Talk-It-Out from AI Foundations, then the instructions prompt),
Step 4 files (plus the Brand DNA document slide), Step 5 test, Step 6
connect, Step 7 skills, Step 8 schedule, then an index of all
nine prompts. Each step's prompts sit straight after it.
James's rules for this deck, all his words: never the word "today"; no
hands-up interaction; no homework; no trade-only examples; no live
building; three short lines per slide he can talk over, no "go and look"
menu lines; interview always comes before instructions. The nine prompts
are shelf cards byte for byte: `talk-it-out`, `project-instructions`,
`build-the-reference-file`, `expert-knowledge-file`, `brand-file`,
`check-its-own-work`, `redline-the-answer`, `scheduled-review`,
`first-skill`. Shared engine (footer `Magnum AI / Coaching`, fill key
`magnum-projects-fill`). Not on the front page: ask James before adding a
library card. Card at `assets/thumbnails/projects.jpg`. Register rows 145
to 152. A private co-branded copy for the group James ran it with is an
Artifact (https://claude.ai/artifact/XhCd6BkrdNewdEkPk6poyZ), built from
this file by a scratchpad script that swaps paths, the sub line and the
footer and adds the group's logo. James pulled the Horseman slide and the
client booklet link on 10 Nov as not for sharing; the Horseman's text is his
IP and never goes in this repo. The group's name and logo never ship in this
repo (hard rule 5). The same co-branded copy is public, for
the group to keep, on Netlify at `magnum-ai-project-setup.netlify.app`
(site `c476cbeb-55b7-4bca-adb2-bd134f980dba`, `noindex`); redeploy it from
the scratchpad build with the deploy-site command whenever the deck moves. It carries its own
share card, `assets/card.jpg` on the Netlify site, the members card with the
group's logo and "Prepared for" line added, rendered in the scratchpad only. A long headline that wraps to two lines
pushes a figure slide over at 1440; shorten the headline, not the points.

**Newsletter by email, 18 Nov, at James's word.** People can now subscribe to the Field Note and This Week in AI on one list, kept in MailerLite (account under james@magnumai.com.au, group "Magnum AI newsletter", form "Field Note sign-up", double opt-in, MailerLite's robot check on). `assets/subscribe.js` is the whole sign-up block, wording and look, and is loaded by every Field Note, the archive and `templates/field-note-template.html` through `<div data-subscribe></div>` plus one script tag; it is on the gate's OPEN list. No key or secret is in the repo. Sending domain magnumai.com.au is authenticated (DNS at GoDaddy; the root SPF record must keep `include:secureserver.net`). Sender is news@magnumai.com.au, an alias on James's mailbox, with replies to james@. The footer address is Horizon's office in Stirling WA, James's choice.

The Wednesday routine now also makes the subscriber email. `templates/field-note-email.html` has six slots; Step 10B in `notes/field-note-prompt.md` fills it and creates a MailerLite draft through the MailerLite connector, which is attached to the routine. It never sends or schedules: James presses send, and his email opens with PRESS SEND ON THIS WEEK'S EMAIL. Live trigger read back equal to the file at 37,879 characters. Two things are unproven until the 25 Nov run: whether the free plan still accepts an HTML draft once the 14-day trial ends, and whether the routine's Auto mode lets the connector call through. WhatsApp continues alongside for a few weeks. Not done: the form and the draft step for This Week in AI, which live in `magnum-newsletter`.

A trick worth keeping: a session can replace a routine's instructions byte for byte without retyping them. Push the prompt file to main, open the routine's Edit box in Chrome, and have page JavaScript fetch the file from raw.githubusercontent.com and set the textarea through the native value setter with an input event, then Save and assert live equals file with a `get`. A synthetic paste keystroke does nothing there.

**Set Claude Up to Handle Your Business Admin, built 21 Nov at `small-business/`, merged to `main` and pushed on James's word ("Push it") the same day.** A guide in the Agent Workforce shell for installing and customising Anthropic's free Small Business plugin, then three jobs: `/monday-brief`, chasing overdue invoices as drafts, and a proposal from a call. Six stages with Done when boxes (`magnum-small-business-stages`), about 20 minutes. Every plugin claim was checked against Anthropic's own plugin files (v1.35.2, fetched from `raw.githubusercontent.com/anthropics/knowledge-work-plugins`, which the sandbox can reach) and the Claude Academy tutorial; register rows 170 to 174. Departures from James's brief, all put to him and agreed: the title says "handle" not "run"; a Connect two tools stage was added, because customising and connecting are separate flows; the payroll and tax skills are left out as US-only; section 10 names the plugin's own Zapier and "Automate this" routes before the custom-build line. No screenshots, at James's word. The customise prompt and the two shelf cards (`smb-chase-invoices`, `smb-proposal-from-call`, shelf now 112) are James's wording verbatim. Hero cartoon `assets/illustrations/small-business.jpg` (Nano Banana 2.1), share card `assets/thumbnails/small-business.jpg` from `small-business/thumbnail.html`, library card on the front page after Agent Workforce. Contrast PASS (folds open and shut), style clean, no sideways scroll at 390, every Copy returns the authored text.

## Decisions already made

- Old training material (the Big 6, ChatGPT manuals, everything in Drive from
  January to June 2026) is not being salvaged. New material only. Full audit
  and the reasoning in `notes/training-audit.md`.
- The By Industry section is speculative. James has no vertical with a
  pipeline. His biggest client is a furniture retailer. Do not build
  industry guides until he says which trade, and expect the answer to depend
  on where his last several paying engagements came from.
- Two weekly publications exist (Field Note here, This Week in AI in the
  newsletter repo). Unresolved positioning question. Not urgent.
- Tool Manuals is one section, not an area per tool. A tool gets a manual
  when it does a job Claude does not and it has done paid work, both. No
  training for other chat models; that is the retired Big 6. Things the
  Sunday Brief finds go to the shelf or a Field Note, not a manual. Decided
  4 Sep.
  Since 11 Oct the section is called Tools and opens with the AI tools
  guide. A verdict card saying what another chat model is and who it suits
  is a recommendation, not training, so Gemini, ChatGPT and Copilot have
  cards there and still get no setup steps or prompting guides.
- Every prompt on the shelf is reviewed against
  `notes/prompt-review-standards.md`, James's September 2026 reference
  checked against Anthropic's live docs. Pasted in verbatim on 4 Sep. The
  Sunday Brief routine and any future prompt work review against it. A
  deck prompt that fails it is fixed in the deck and on the shelf together.
- No third weekly publication. The Prompt Shelf is cumulative and undated so
  it grows without James having to write anything on a schedule. Decided
  4 Sep.
- The Sunday Brief (the routine that reads the week's AI newsletters for
  James) feeds the shelf. It moved from a Cowork task to a Claude Code
  routine on 4 Sep so it runs with no Mac awake. Its prompt is versioned at
  `notes/sunday-brief-prompt.md`. The routine drafts shelf cards straight
  into `prompts/index.html` on a branch named `sunday-brief/<date>`. Since
  1 Nov, at James's word, cards that pass every check publish themselves and
  the email gives a line to take each one down; anything else waits for his
  yes in block B.
  The vault is the `Vault` folder in Drive, synced to the Mac; the routine
  adds one dated file a week there and never edits the four standing files. Deck prompts on the shelf are the authored text and are
  never rewritten; a fix to a deck prompt is made in the deck and the shelf.
- The audience copies prompts, it does not read them off the screen. Prompt
  slides are built for that.
- Joelinda joined on 20 Sep, four to five hours a week, growing. Her work is
  follow-up: invoice emails, after-sales notes, and social drafts later. Hard
  rule 7 changed for it. Her setup is a **personal Claude Pro on
  joelinda@magnumai.com.au, paid by James, billed monthly**, not a Team seat.
  A Team plan was recommended first and withdrawn on his facts: he is on Max
  20x that flexes to 5x by the month, so a fixed USD $50 is the wrong shape,
  and one of the two minimum seats would be a login he never opens. Anthropic's
  own help centre confirms one email can hold both a personal Max account and a
  Team org account, switched from the account menu, so the Team option stays
  open with no migration. Do not re-propose it until one of these: a second
  person joins, she passes about ten hours a week handling client files, or
  maintaining the project context in two places starts costing retyping.
  The three Pro gaps are each mitigated in one step: James holds the mailbox so
  he holds password recovery, he builds her project himself, and he turns the
  training toggle off before she signs in.
  Nothing about this ships to the members area. The repo is public and every
  file in it is fetchable at the Pages URL, `notes/` included, so internal
  operating material lives in Drive. Three documents are in
  `Staff Docs / Joelinda Onboarding`: her onboarding document, James's setup
  checklist, and the project instructions block, which is built on the six
  levers in order and is the source that the project in her account copies.
  `james-writes` is deliberately not on her account: she signs her own name, so
  she gets Magnum's register rather than James's voice. Two prompts were scoped
  and not built, correctly: after-sales notes runs through Fireflies and Netlify
  and James has not taught her the pipeline, and social is unsettled. Write them
  from what he actually does once he has run each one with her, never from a
  guess about the pipeline.

  **Where the setup actually got to, 23 Sep.** Done and verified: her mailbox
  exists, her Claude Pro account exists on monthly billing, the training toggle
  is confirmed **off**, the Magnum AI project is built with the instructions
  block pasted in, and the Microsoft 365 connector is on her account. Left for
  James: share the `Joelinda Onboarding` folder as Commenter, and hand over both
  passwords by message with the document link by email. Left waiting on her: she
  creates a Google account on her Magnum address, and only then can James share
  the calendar and she add the Google Calendar and Drive connectors.

  Four corrections the live setup forced, all recorded because each one was
  wrong in the documents first. Magnum's mail is Microsoft 365 **bought through
  GoDaddy**, so user creation happens in the GoDaddy Email and Office Dashboard
  and not `admin.microsoft.com`; the checklist said the wrong console. GoDaddy
  bundles Advanced Email Security into every plan it sells, so that is not an
  add-on to decide about, and the three tiers on the page differ only on price
  and desktop Office, none of which she needs. The mailbox went **annual** at
  AUD $104 because it is infrastructure nobody cancels mid-year, while the
  Claude seat stays **monthly** because it is tied to whether a four-hour-a-week
  arrangement holds; those are different risks, not an inconsistency. And she
  keeps her own display name, `Joelinda [surname], Magnum AI`, because the
  display name rather than the address is what a client reads.

  James's own instinct closed one thing worth keeping: he stopped the setup at
  the Claude onboarding questions because filling them in takes the learning
  away from her. Right call. The line is that Magnum's context is his to paste
  and everything about her own preferences and connectors is hers to do, which
  is what Make Claude Yours teaches. Row 9 of her sheet moved from James to
  Joelinda for that reason.

  One rule was added to her document after the fact and it is a real gap.
  Rule 8: never act on an email about bank details or where a payment goes, ring
  the person instead. She is about to be the person sending invoices from a brand
  new address for an owner who is often mid-session, which is exactly the
  invoice-fraud profile, and no filtering catches it because the email carries
  no attachment and no link.

  **The revocation lever is the mailbox, not a Claude password**, corrected
  23 Sep when James reported from the live product that Claude signs in with an
  emailed code rather than a password. Three places had said otherwise and all
  three are fixed: her document's section 1 now walks her through the code, the
  rule telling her not to change the Claude password is gone because there is no
  such password, and the reasoning here is corrected. The lever still works and
  is arguably better: James owns the mailbox at the GoDaddy level, so resetting
  its password stops the sign-in code arriving and locks the Claude account in
  one move. The lesson is the ordinary one, that a login flow assumed from
  training is worth one question to somebody looking at the screen.

  One accepted exposure, named to James and his call: on a personal Pro plan
  there is no admin and user split, so she is the account holder and can change
  the payment method or cancel the plan. Receipts also go to her address. He
  accepted both on the grounds that he trusts her and will have receipts
  forwarded. The recommendation he did not take up was putting a separate or
  virtual card on that account rather than his main Mastercard, since the
  password travels by message. Do not re-litigate it; the exposure is bounded
  at one cancelled subscription.

  Two live spreadsheets hold the running state, and they are the reason a new
  session does not start from nothing. `Staff Docs / Joelinda Onboarding /
  Joelinda Onboarding · Action List` is the shared one, 29 rows, owner per row,
  and it is the only thing shared with her. `Staff Docs / Magnum AI · James
  Action List` is his own backlog, 13 rows, deliberately one folder up so
  sharing hers does not share his. **Share the subfolder, never `Staff Docs`
  itself**, which holds his backlog and other staff material. The Drive
  connector on her account can only reach what has been shared with her address,
  so the sharing is the boundary and there is no permission to get wrong.

  The Drive connector cannot edit cells, only create files, so a session cannot
  tick a status on either sheet. James ticks them. A session that needs to change
  a sheet has to recreate it, which changes the link, so do not do that once he
  has started ticking.

## Next

**The Brand Studio, built 21 Oct at James's word.** James's done-for-you
version of the Brand DNA module lives in Google Drive at Magnum AI / Brand
Studio, not in this repo, because it holds client material. It runs from the
Code tab with that folder open: a CLAUDE.md with the rules and fourteen
stages, the sixteen prompts, the empty template, an intake list, a QA gate,
and one folder per client. Its prompts are copies of the guide's: after any
prompt change here, run `node tools/check-brand-dna.js --export "<Drive
path>/Brand Studio/prompts"`.

On 9 Sep, later, the whole members area moved to the white, navy and
coral palette in one pass (see House style above): every page, all four
decks, the shelf, the Field Notes, the brand page, the manual, the rollout
exemplar, the card sources and templates, and all eleven share cards
re-rendered. The swap was scripted (simple token and hex replacements
plus texture and shadow removal) and the deck check passed after it.
Later that night James asked for every old-style page to follow, so
Fine-Tune, its card and the Buyer's Agents guide moved too. Field Note
01 has no card source, so its card is still the old look; regenerate it from
`templates/field-note-thumbnail.html` when convenient. James chose this
look from mockups after supplying a white, red-orange reference; the
decision and the hex values are final.

On 15 Sep James put the front page to Claude Design over the GitHub
connection he had just made, and asked it for the three things most in a
first-time reader's way. All three checked out against the files and two
were built the same day. This is the first outside read of the members area
and the connection is worth keeping: it reads the repo rather than a
description of it, and it caught the one grey nobody had.

**Built.** The masthead carries a primary action, `Start course one`, a
bright coral block with ink text (6.28:1) pointing at `ai-foundations/`.
Before it, eleven cards carried identical weight and an identical coral
`Open the course`, so the page told a reader to start in order and gave
them nothing to press.

The phone no longer deletes the part that explains itself. `.step p` and
`.step .meta` were both hidden under 820px, so Start Here collapsed to four
bare condensed-uppercase titles with the levers figure gone too, which left
a first screen of a headline, one line, and four cryptic labels. The steps
are now a two-column grid on the phone, number beside title, description
under it, and the course label is the thing that goes instead. Most readers
are on a phone, so they were getting the least explanatory version of the
only element whose job is orientation.

And the sticky nav says what it does. Its summary read `Courses`, the
current section name, rewritten by the IntersectionObserver as you scrolled,
so the one navigation aid on the page looked like a heading rather than a
control. It reads `Jump to a section` now, fixed, and the current section is
marked inside the open list instead (`.subnav-list a.is-current`). The spy
maps both nav variants now rather than only `.subnav-row`.

**Built after James said go.** The third finding was that the same four
courses appeared three times under three different names: Start Here step 01
was `How to talk to it`, the card below it was `Stop prompting. Start
talking.`, its meta said `Course one · AI Foundations`, and a `.ref` line
pointed at `bots/` which was already step 00. Someone who knows the material
reads a name and a tagline. A first-timer reads four items and cannot tell
what they have already covered, and on a phone the duplicate set arrives
immediately after the first.

Every course now carries one name in both places: Chatbots, Agents and Bots,
AI Foundations, Make Claude Yours, Work That Runs Without You. The plain
English line that used to be the Start Here heading is not lost, it leads
the description underneath (`How to talk to it. What it is, the 6 Levers`),
which is where it does the work without competing with the name. The card
taglines went the same way into body copy. Step metas shortened to `Course
one`, `Course two`, `Course three`, since the name is now in the heading
above them. The `.ref` line to `bots/` came out of the courses section
because step 00 links it six inches higher up. This overturns the 11 Sep
decision to keep the duplication; James looked at it again on 15 Sep with
the outside read in front of him and changed his mind. No URL moved and
`#sessions` is unchanged.

Same day, the grey. `--mute` was `#7A7A7A` (4.14:1 on paper) on every page
except the front one, which moved to `#63615C` (5.97:1) on 11 Sep. 37 real
uses across 11 files, all small text between 10.5px and 17px. All swept to
`#63615C`. `fine-tune` carried its own `--muted:#7A7A7A` plus two literal
uses, and a `--faint:#9A9A9A` at 2.72:1 that set the footer signature at
11px; those are `#63615C` and `#706D69` (4.97:1). The `manus-bridge` figure
text was `#7A7A7A` in SVG fills and is `#63615C`. The brand page swatch and
its printed token block both published the failing value and now publish the
passing one.

Two `thumbnail.html` sources still carry `--taupe:#7A7A7A`. Left alone
deliberately: they are 1200x630 share cards, the text on them is large, and
changing the source without re-rendering the JPEG would put the two out of
step. Re-render them with the cards next time the card set moves.

The deck check passed after the token swap (110 slides, four decks, four
window sizes).

Also 15 Sep, the section heading. James has raised this several times and was
right every time: `.label` was a 12px mono eyebrow, so on a page whose whole
job is finding things the section names were the size of captions. He sent a
reference (Danny Dimas, `dannydigitalbrain.netlify.app`, blocked from the
sandbox but readable in his screenshot): ghosted outline numbers down the left
of a contents list, the live one filled and glowing.

It is an index entry now, not a caption. A ghosted coral number in Oswald at
56px sits beside the section name in Oswald at 40px ink, both under a 3px ink
rule. The number fills to full `--rust` while the cursor is anywhere in that
section. That is the one piece of movement the system allows, because it tells
a reader where they are rather than decorating.

The glow was not copied and should not be. Danny's page is near-black, so
light reads as luminous; ours is white paper and the house style bans glows
and shadows outright. Ghost to solid is the same idea translated to the ground
it sits on.

Rolled across all eight pages that carry a `.label`: the front page (six
sections numbered 01 to 06), `privacy/` and `manus-bridge/` (which already
carried `01 ·` inside the label text, so the number lifted into `data-n`),
`brand/` (numbered 01 to 07), `prompts/`, `newsletter/`, and both
`starter.html` templates. `data-n` is optional: leave it off and the number
hides itself, which is how the shelf's dynamic moment and area headings work.

Two faults found and fixed in the same pass. `privacy/` and `manus-bridge/`
open with a breadcrumb that reused `.label`, so it would have become a 40px
heading; it has its own `.crumb` class now, carrying the old small mono
treatment. And both pages put an `h2` directly under each label, which gave
two stacked uppercase headings, the exact busyness this change exists to
remove. `.label + h2` steps down to a deck line at around 20px, sentence
case, body colour. That is also the shape of Danny's list: number, title,
subtitle.

The Prompt Shelf section on the front page was rewritten for the same reason
James raised it. It said PROMPT SHELF, then a paragraph listing the five
filing moments, then a card headed `Every prompt. One shelf.`: the name three
times in three shapes with taxonomy in between. It is one name and one line
now, and the card said `Fourteen cards and counting` when there are 47.

The skill carries all of it, which is the part that stops this recurring:
`SKILL.md` (both copies) has the rewritten label component, the `.crumb` rule,
the `.label + h2` note and the `coral-ghost` row; `tokens.css`, both
`paste-block.md` copies and `house-style-block.md` carry the CSS and the
token; and `scripts/check_style.py` learned `F7BAB0`, since it correctly
flagged the new token as off-palette on first run.

Two checker findings are accepted functional exceptions, stated here rather
than fixed. The sticky nav's `box-shadow:0 1px 0 rgba(0,0,0,.18)` is a
hairline under a sticky bar, not a decorative shadow. The shelf's `More below`
gradient is load-bearing under hard rule 11, which requires a clipped prompt
to say so. Deck check, field note check and the style checker all pass.

Same treatment went onto the decks on 15 Sep, at James's request. The deck's
index is the slide list behind the SLIDES button, so that is where it landed,
in all four decks through the shared engine.

Section names in that list were 12px mono and slide numbers were buried inside
the button text as `12. Why it starts to drift`. The number is its own column
now, ghosted, and it fills bright coral with the title going white when the
cursor is on the row. Section names are Oswald at 24px over a hairline, and
the panel's own heading is Oswald at 40px under a bright coral rule. This is
the one place the reference's glow works literally, because the list sits on
navy, so light reads as light.

New token `--coral-ghost-navy` `#A1524E`, bright coral at 58 per cent over
navy, 2.65:1. It is the resting index number on a dark ground and nothing
else, the dark-ground twin of `--coral-ghost` on paper. Neither is text you
read; the title beside it carries that job.

Two bugs made and caught in the same pass, both worth recording. `#menu
button` also matches the CLOSE button, so `width:100%` stretched it across the
whole viewport and off screen. The rules are scoped to `#menulist button` now.
And the `basics` tag is a `::after` on the button, which the new grid placed
as a third grid item, so it dropped into the number column; it carries
`grid-column:2`. Both were found by asserting in the browser rather than
looking at the render: the close button's rect against the viewport, and the
resting and hover colours read off `getComputedStyle`.

One retired value went with it. The menu overlay was `rgba(74,66,60,.97)`, a
beige-system brown, and the footer nav buttons were bordered `#8C8275` from
the same dead palette. Overlay is navy now and the borders are `var(--olive)`.

Still off-palette in the deck engine and left alone deliberately, because
fixing them means auditing the engine's whole palette rather than the index:
`#46545F` (`--olive-2`), `#C8402F`, `#8E97A3`, `#3A4756`, a `box-shadow` and
the `More below` gradient, which hard rule 11 requires. `#6F675C`, another
beige-system grey, survives in two `runs-without-you` figures and as `--muted`
in `manus-website-manual.html`. Worth a pass, not urgent.

Deck check passes at all four window sizes across all four decks.

The Manus website manual was brought onto the house palette on 15 Sep, and it
was a bigger job than the one hex that started it. `#6F675C` was the visible
symptom; the page was still running the beige system underneath it: `--hair`
`#C9BFAC`, `--accent-dark` `#C9542F`, a dead `--grid` at
`rgba(120,90,60,.13)`, and a `#413931` hairline inside the ink prompt block.
It carried no `--rust` or `--coral-text`, so it had never had the two-coral
split at all.

A browser audit against real painted backgrounds found three failing rules
across 40 elements, all of them bright coral `#FF6F5E` used as small text on
paper at 11 and 12px (2.64:1) plus `#C9542F` at 15px (3.32:1). Bright coral is
a fill colour and the house style says so; it was carrying the running head
marker and every one of the 34 section labels. Those are `--coral-text` now,
the one genuine fill use (the nav's active dash) is `--coral-bright`, the copy
button's hover is `--rust`, and the `.goldline` on the navy block is
`--coral-bright`.

One fix needed a second pass, and it is the kind that will recur. `.phase
.pnum` went to `--coral-text` with the rest and still failed at 2.8:1, because
`.phase` is a navy block and `#C63A2A` is tuned for paper. On navy the house
value is `--coral-bright` at 5.32:1. The audit caught it because it measures
the ground each element actually sits on rather than assuming paper. Zero
failures now, and the style checker passes the file clean.

The 150px section numbers on that page are a false positive worth knowing
about: they are `--paper` fill with an ink stroke, so an audit reading only
`color` calls them 1:1. They are outlined numbers, which is the index
treatment this site arrived at independently on 15 Sep. The audit skips
anything with a non-zero `-webkit-text-stroke-width`.

**A hard rule 1 breach that every check had missed.** The page carried 29
em dashes and the brand page 3, all written as `&mdash;`. Every sweep this
repo has ever run looked for the character, so an entity was invisible to all
of them. All 32 are middots now, and `check_style.py` matches `&mdash;`,
`&#8212;` and `&#x2014;` as well as the character, verified against a fixture
carrying both forms. A full-site sweep with the fixed checker returns nothing.
If another rule is ever checked by searching for a literal character, ask what
its entity is first.

Last on 15 Sep, the Field Notes. James asked whether everything was sorted, and
the honest answer was no: all four issues were still in the retired style, which
the handover had claimed was swept on 9 Sep. It was not.

The visible fault was the 9 Sep offset shadow, still live on the rule and
exercise numbers as a five-layer stacked `text-shadow`. That is the exact
treatment retired with the beige system, and the Field Notes were the only
thing on the members area still doing it. Gone from all four issues and from
`templates/field-note-template.html`, which matters most because the Wednesday
routine builds from it.

With it went the beige-system values: `#F6ECDC` to `#F4F1EA`, `#C9BFAC` to
`#C8CDD3`, `#8F8779` to `#8E97A3`, and `'Helvetica Neue'` out of the body stack,
since a fourth typeface is a fourth typeface even as a fallback. That half was
invisible, because every one of those sat on a dark ground where the retired
cream and the house cream are two shades apart. The shadow was the part a
reader could see.

One thing proposed and not built, because the proposal was wrong. The rule
numbers were going to take the ghost-to-solid index treatment with everything
else. They should not. A Field Note is a print document with its own print
rules, those numbers are numbered content rather than navigation, and a ghosted
number prints at twenty per cent. They stay full `--rust`. The index treatment
is for section headings you move between, not for numbered items inside a
document.

`check_style.py` gained two refinements in the same pass, both because it was
flagging correct work. `border-radius:50%` is a circle, and circles are in the
figure language; only other radii are rounded corners now. And a `box-shadow`
with no blur and no spread is drawing a bar, not casting a shadow, which is how
the Field Note icons stack rules (`box-shadow:0 13px 0 var(--rust)`) and how
the front page draws its sticky hairline. Both changes were proven against a
fixture carrying the allowed and the banned form of each, so the test tightens
rather than just going quiet.

What is left, and it is deliberate. Twelve `*-thumbnail.html` share card
sources still carry `#F6ECDC` or `#7A7A7A`. Every one paints a caption on a
slate or navy plate where the retired value and the house value are
indistinguishable, and changing a source without re-rendering its JPEG puts the
two out of step. Re-render the card set and fix all twelve sources in the same
commit, next time the cards move for another reason. Also still open and the
same call: `#8E97A3` (4.92:1 on navy, used site-wide), `#46545F`, `#C8402F`
and `#3A4756` in the deck engine.

Done, 15 Sep: the Cowork setup guide is built and shipped, following
`notes/cowork-guide-brief.md` without re-scoping. See the entry under Where we
are, including the draft band that should not have been there and the softening
of hard rule 10 that followed it. Nothing on it is outstanding and nothing on
it is James's. He will feed back changes as he runs through it with clients,
which is the normal way anything here gets better. The research prompt in the brief is still the thing to
re-run when the page goes stale; it was run on 15 Sep and its findings are on
the page's sources block.

Where this session stopped (15 Sep, later): the Cowork setup guide is built
and on `main` at `cowork/`, with five prompts on the shelf (52 cards). Hard
rule 10 was softened the same day, at James's instruction, because this build
sent the fact checking back to him and that is the opposite of why he built
the routine. Slide 31 came off his list for the same reason. Along the way a
live deck prompt was found asserting a product fact that stopped being true on
25 August, and two contrast faults were found and fixed, one of them inherited
by copying the privacy shell and live on two older pages. The contrast audit is
now `tools/check-contrast.js` rather than something each session rebuilds.

Last thing that day, and the one worth carrying. James asked to see the page
rather than the checks, so it was rendered and looked at. That found four
faults nothing else had: the page still called itself two prompts in its meta
description, both social descriptions, the masthead standfirst and two body
cross-references; links in body copy rendered in the browser's default blue on
this page and on `privacy/`, because no page on the members area had ever set
a colour for a link inside a paragraph; and the `.path` chip, a block
component, was used mid-sentence where its vertical padding shoved the line
apart. All fixed. Every gate passed before and after, because none of the four
is a palette or contrast question. Render the page and read it before calling
anything done.

Deck check, field note check, style checker and contrast audit all pass.

A fifth routine was proposed on 15 Sep and decided against the same day, after
James asked for it to be stress tested. Do not propose it again before
1 November without new evidence.

The idea: a routine that researches what the model vendors have shipped, then
silently updates live training on the members area to match, and separately
writes a client-facing note about anything worth knowing.

The second half already exists twice. This Week in AI is a weekly four-minute
briefing on what moved, which is exactly "new model landed, here is what you
use it for", and the Field Note is one idea taught properly. The 4 Sep decision
against a third weekly publication stands. What the idea was really poking at
is the positioning question between those two, open since 4 Sep, and a third
product makes that worse rather than settling it.

The first half is 80 per cent built as the fact-check routine, and the missing
20 per cent is the part that should not be built. Silent replacement on `main`
means a wrong menu path reaches a client under James's name with no diff and
no signal. The branch costs ten minutes a month to read and prevents exactly
that. The premise is also weaker than it looks: a new model does not
invalidate the 6 Levers or how to talk to it. What goes stale is interfaces,
plans and prices, which is what the register already tracks.

The argument that settled it is hard rule 7. Four routines already touch this
work and two of them had never fired. A fifth before any of them has run a
month is how a one-person business acquires permanent operational complexity.
Revisit in November from what the four actually produced.

One piece of the idea was worth having and shipped the same day. The register
tracks claims that can go wrong and nothing that is newly right, so the
fact-check prompt gained a WORTH KNOWING section: at most three newly shipped
things per run, only if a non-technical owner could use one this month in a
sentence that needs no second explanation, explicitly excluding model names,
prices, APIs, context windows and benchmarks. It reports and does not act: no
page, no issue, no register row. It goes in the email and the log, not into
the Sunday Brief's vault, because a routine writing into the vault would be a
silent pipeline and this is meant to put one line in front of James once a
month. `notes/fact-check-prompt.md` holds it and the live trigger was updated
with `update_trigger` and read back byte-identical.

Two facts learned reading the triggers back, both closing open items.

The fact-check routine (`trig_01Ug88bf3JAkccEhX6f7Nd2x`) already carries
`Webes77/magnum-guides`, Gmail and Google Drive. Item 2 below is fully closed
for both routines now, not just the Field Note. Do not raise it in October.

And the Field Note routine fired for the first time on schedule, 15 Sep
20:01 UTC, which is Wednesday 16 Sep 6:01am Gold Coast, and finished
SUCCEEDED eleven minutes later. It pushed `field-note/2026-09-16` carrying
Field Note 05, Arguing, built from the shelf fallback because the 13 Sep vault
file predates the `field-note-commission` section. That is the fallback
behaving exactly as designed on the one week it was always going to be needed.
The branch carries the page, the card source, the rendered card, both index
links and its own log entry. James reads the diff; nothing is merged.

Issue 05 went to `main` on 16 Sep after three rounds of James reading it, and
each round changed the routine rather than only the issue.

Round one: the routine was writing a scaffold and leaving 23 blank brackets
for James. He overturned the 14 Sep decision that produced that. "It's never
the rule that I'm going to write the piece. The whole point is to automate
this." The routine now writes the whole issue in his voice through the
`james-writes` skill, and the one thing it must never invent is a fact about
James. If it needs a story, it builds it from something already recorded in
this repository. Never attribute an event to him that was made up.

Round two: too long and too busy. Measured rather than guessed: 1,618 words,
9.5 phone screens, eight minutes, on a cover claiming three. He asked for a
bottom line up front, so the issue now opens with a BLUF block carrying the
hook, the prompt itself, and nothing else. The rest of the issue is still
there, below it, for anyone who wants it. A reader on a phone on a Wednesday
morning gets the usable thing in the first screen and can stop.

Round three, and this is the rule worth keeping: an instruction is not a hook.
"Stop asking whether the plan works" is a task. "It will tell you the plan is
good. It has not checked." is a hook. James named the register, Stephen
Bartlett on Diary of a CEO, and the psychology is the point: a reader who sees
a wall of text does not start. The share card carries the same words, so what
gets shared and what gets opened are the same sentence. The BLUF now ends at
987px, 1.17 phone screens, 169 words.

All three rules are in `templates/field-note-template.html` as `EDIT · VOICE`
guidance and in `notes/field-note-prompt.md`, which was pushed to the live
trigger and read back byte-identical. The prompt file had drifted from the
trigger in seven places and was reconciled in the same pass; check them
against each other before editing either.

Round four, 16 Sep, and it is the one that actually fixed the length. The
BLUF had been put on top of the seven pages, so the issue got longer: 1,923
words, 4.7 phone screens even after it. James read it again and said so. The
seven pages are three now, and what came out is the argument for the shape.
Page 03 argued the same point page 02 had already made. Page 05 reprinted the
prompt that now sits up top. Page 06 was three habits. Page 07 was five
exercises, which is the homework James took out of all three courses on 7 Sep
because he does not want anyone leaving with tasks; it had been sitting in
every Field Note since. Nothing was cut that the issue needed.

Now: 851 words, three pages, 4.7 phone screens to 1.6, cover reading time
three minutes rather than eight. The BLUF also gained the copy button, because
the prompt now lives there and nowhere else, and a phone reader is not
selecting five lines by hand.

The template, `tools/check-field-note.js` and the live routine all moved with
it, which is the part that matters: `--shape` is three pages, five rules and
one prompt now, the check accepts a prompt in the BLUF as well as on a page,
and the routine prompt carries the reasoning so the next issue arrives short
rather than being cut by hand every week. If an issue feels thin at three
pages, the idea is thin, and the answer is a different shelf card, not padding.

Round five, 16 Sep, and it is the one that changes what a Field Note is for.
James read the short version and said the prompt itself was basic: "like
having a steak dinner and smothering it in so much other food you lose the
basics of it. The purpose is the prompt, really." He is right and the whole
programme had the priority upside down. Four rounds went into the frame around
a prompt nobody had looked at.

`redline-your-plan` was 268 characters and failed five items of
`notes/prompt-review-standards.md`: no role (item 7), no output format (item
5), no guard against invention (item 9), no severity ranking, and no reason
given for why the answer matters (item 2). It asked three things in prose and
got three paragraphs back, with the fatal objection buried wherever the model
felt like putting it.

It is 976 characters now and built on the six levers in order. Role, the most
experienced operator in the trade with nobody paying them to be encouraging.
Context, my own time and money, so a miss costs a week rather than a mark out
of ten. Constraints, work only from what is written and say what is missing
rather than filling it, because an invented risk sends me chasing a problem I
do not have. Tone, blunt and specific, name the thing not the category.
Format, three headings. Output, THE ONE THAT MATTERS with what it costs, WHAT
I HAVE ASSUMED with the question I should have asked, WHAT YOU WOULD WANT TO
KNOW. The last line is the one that earns it: if the plan holds up, say so in
one line, do not invent a fourth problem to look useful. That closes both
failure modes at once, the flattery and the manufactured objection.

Fixed in the deck and on the shelf together, per the standing rule, because it
is P3 in AI Foundations as well as a shelf card. The deck slide dropped from
four points to three, since the prompt is longer and hard rule 11 says the
points go, never the prompt. `tools/check-decks.js` passes at all four sizes.
The card's `levers` went from three to all six, which is now true of it.

Two knock-on fixes. `flow()` on the shelf only recognised an ALL-CAPS label
ending in a colon, so a bare caps heading on its own line was being joined into
the paragraph below it, which is the research-card fault from 13 Sep in a new
place. The pattern now also matches a full caps line. Proven by running both
the old and the new function over all 49 stored prompt bodies: exactly one
changed, the intended one. And the routine's word budget moved off the prompt
entirely. It was "under 170 words" for the whole block, which a real prompt
cannot fit inside. The frame around the prompt holds 90 words, one line each
for the three answers, and the prompt is as long as it needs to be. If the
block runs long, the frame is what gets cut.

A drift worth recording, because it was mine and it is easy to repeat. The
15 Sep push to the trigger was typed out by hand rather than pasted from
`notes/field-note-prompt.md`, so it overwrote the live prompt with a thinner
version missing Steps 5 to 11's detail. The file is the source; extract its
body after the `---` under `## The prompt` and push those exact bytes, never a
retyped version. Reconciled and pushed on 16 Sep, 16,252 characters, read back
identical.

Round six, 16 Sep, two faults James found reading the rebuilt version, both
about the reader rather than the content.

The hook opened on a bare pronoun. "It will tell you the plan is good. It has
not checked." Whoever wrote that knew what "it" was; a client meeting the line
cold in WhatsApp does not, so the sentence asks them to work before it has
earned anything. It reads "Your AI just told you the plan is good. It never
checked." now, and the rule is in the routine: the hook names its subject in
the first three words, never a bare pronoun. The card, the page and all three
meta descriptions carry the same words, and the descriptions were stale
anyway, still advertising five exercises that went on 16 Sep.

And the three pages are behind one dropdown. Cutting seven pages to three made
the issue shorter without making it lighter: the content was still sitting
there on load, and James said it still reads as a pile of work. The page now
loads at 2.2 phone screens with nothing on it but the hook, the three answers,
the prompt and one bar reading "Why it agrees with you, and the five rules for
arguing back". Opening it gives the same 5.5 screens as before, by choice
rather than by default.

The one thing to get right when this is copied: a closed `<details>` prints
nothing, and a Field Note is a print document. The page forces it open on
`beforeprint` and the print stylesheet strips the summary and the border, so
a printed issue is exactly what it always was. That handler and the `.deep`
CSS were lifted into `templates/field-note-template.html` verbatim rather than
retyped, so the two cannot drift.

**A Field Note is a standalone publication now, 16 Sep.** James said it
plainly: he sends single issues to people who are not members, including old
clients he is just passing something useful to. The page was a door into the
whole members area, twice over. The top bar read "Back to Magnum AI Members
Area" and linked to `index.html`, and the archive under it carried the same
link, so an old client sent one issue was two taps from the courses.

Both are gone. The top bar is a wordmark, "Magnum AI", not a link. The archive
lost its back link. The archive stays linked from the issue, because that is
the Field Note's own home and more of this is exactly what you want an old
client to find. A member reaches the members area from the front page, which
is where they came in, so nothing is lost that was being used.

Everything on the members area is public with no login, so this was never
about keeping anyone out. It is about what the page presents itself as. An
issue that opens with a door into a members area is showing a non-member a
room they are not in, which is the wrong first impression for something being
shared as a favour.

`tools/check-field-note.js` enforces the new rule rather than the old one: it
now fails an issue that links to `../index.html` and fails one that has lost
its archive link. The rule was inverted rather than deleted, so this cannot
quietly regress. Applied to all five issues and the template in one pass.

The archive's own copy was stale with it and moved in the same commit: "read
it in four minutes" became the thirty seconds the prompt actually takes, and
the About paragraph now says the prompt is at the top with the reasoning a
click below, which is what an issue has looked like since this morning.

One thing left as it is, and it will show in the style checker. The Field Note
share cards draw a stack of pages with a five-layer offset `box-shadow`, and
all four of 02 to 05 plus the template carry it. Changing 05 alone would put
it out of step with the three beside it on the front page. It goes when the
card set is re-rendered, with the twelve sources already listed above.

Where this session stopped (15 Sep): the outside read of the front page is
above, all three findings built. The section heading is an index entry across
all eight pages. The Field Note routine is set up. James confirmed the
repository and the connectors on 15 Sep and asked, plainly, to stop being
asked about it. Do not raise it again. The first fire is Wednesday 16 Sep and
the run itself is the only remaining signal; if it fails, read the failure,
do not ask him whether he did the setup. He has also looked at the members
area on his phone and it reads correctly.

The shelf keeps its name. James was asked directly on 15 Sep after saying
"Prompt Library" twice, and confirmed Prompt Shelf stays.

Also on 15 Sep, on a branch and not yet merged: the team seats guide at
`team-seats/`, rebuilt around a four-question personal-versus-team tool
after James replaced the flat cost calculator. It carries the swept
palette, so nothing on the members area is left on the old coral.

Where the session before that stopped (14 Sep): four things shipped. The midweek Field
Note routine is built and live, and needs its repository and connectors
attached before it fires on Wednesday 16 Sep (item 2 below), which is the one
thing waiting on James. The levers strip came off the Prompt Shelf cards. The
privacy reference page is live at `privacy/`. And the team seats guide is live
at `team-seats/`, carrying the first interactive tool on the members area that
is not a prompt: four questions returning a personal-versus-team lean, with
the guide beneath it as six closed accordions. Nothing from the 13 Sep
handover is outstanding.

James also said he wants a slight redesign of the members area. The shelf
change was the first piece of it. What else he means has not been scoped, so
ask before touching the front page.

Where the session before that stopped (9 Sep): the bots reference deck is
live and James has not yet read it through. That read is the next thing; the
vendor slides (ChatGPT, Grok Bot, OpenClaw) carry dated facts and want a
re-check before any room sees them after October. Before that (7 Sep, night): Foundations is ready for
the 8 Sep occupational therapy room at 30 slides with the OT example
set on the main slides. Swap `const EG = EGS.ot` back to `EGS.trades`
after that session, or add a set for the next room. The open work, in
order of value:

0. Two of the three parts are closed. James confirmed on 16 Sep that the four
   corrected skills are in Claude (magnum-house-style, gamma-architect,
   magnum-client-rollout-doc, design-director; sources stay in
   `brand/skill-updates/`). The brand page carries its PDF
   (`brand/Magnum-AI-House-Style.pdf`, regenerate when the style changes) and
   the Drive folder "Magnum AI House Style" holds the paste-ready block.

   Still open, and it is the one live defect on the members area: the AI
   Foundations lever slides are still on `const EG = EGS.ot`, the occupational
   therapy set built for the 8 Sep room. Every lever slide has taught through
   "You are the practice manager of an occupational therapy clinic" for the
   eight days since, to whoever opens a public course deck. `EGS.trades` is
   the general set and the right default for a page anyone can reach. It is a
   one-line swap either way and it was put to James on 16 Sep, because which
   set is right depends on his room schedule and a session cannot see that.

   Also still open and his alone: clearing the Mac desktop of old-style
   (beige and rust, black and gold) files. Needs Cowork with desktop access,
   the prompt was given in chat on 9 Sep, and nothing is deleted, only moved
   to a dated review folder.

1. Done, 16 Sep. James checked the team seats guide and the Manus Bridge
   walkthrough live and both read correctly. Nothing waits on him on either,
   and neither is to be raised again.

   Band logging was asked for on 15 Sep and decided against the same day.
   James wanted a count of which band each completed run lands on, as a
   feedback loop on whether the weights call it right over time. It is not
   built and should not be proposed again without a new reason. Two grounds,
   and the second is the one that matters.

   There is nowhere to put it. This is static GitHub Pages: no backend, no
   workflows, no analytics anywhere in the repo, and the only `fetch` on the
   whole site is the front page reading the newsletter's `issues.json`. A
   browser cannot write a counter file. `localStorage` would sit on each
   client's own device and James would never see it. Any real version means a
   third-party service, which is a recurring cost and a new moving part on a
   one-person business, and a tracker on the site that hosts the privacy page
   is its own positioning problem.

   And the metric cannot answer the question. A band distribution with no
   accuracy signal reads identically whether the weighting is wrong or most
   small businesses genuinely are borderline. It counts what people got, never
   whether it was right. The thing that would close that loop, a one-tap "does
   that sound right?" on the verdict, is ruled out by the same brief that asked
   for the logging. Until that changes, the honest feedback loop is James
   watching a client use it in a session, which he does anyway.

2. Done, and closed for both routines. The Field Note routine
   (`trig_016pPJPsm8D3yUZs81wquraU`) fired successfully on its first run,
   Wednesday 16 Sep 6am Gold Coast, and pushed `field-note/2026-09-16`.
   The fact-check routine (`trig_01Ug88bf3JAkccEhX6f7Nd2x`) was read back on
   15 Sep and already carries the repository, Gmail and Google Drive. Nothing
   here waits on James and nothing here is to be raised with him again.

   Standing note for every future session. `list_triggers` returns the
   schedule and the run history but never the attached repository or
   connectors, so a session cannot verify this and must not keep asking. If a
   run fails for want of a connector, the failure says so and that is the
   thing to act on.

3. Done, 14 Sep. The hotter coral is site-wide and the split is closed.
   Keep `tools/`-style discipline on it: the contrast audit that took this
   from 80 failures to zero is worth re-running after any palette change,
   and the rule it enforces is that `--rust` never paints text under 18px.
   Use `--coral-text` there.

4. Done, 15 Sep. James checked the front page on his phone and it reads
   correctly, including the sticky nav's dropdown, which only appears under
   820px.
5. Off James's list as of 15 Sep, under the softened hard rule 10. Make
   Claude Yours slide 31 (Record a skill) has never been eyeballed in the
   live product, three sources agree with it, and the 15 Sep Cowork research
   did not find it while finding a different route to creating a skill. That
   is now row 11's problem and the monthly fact check's, not a task for him.
   If he happens to be in the plus menu he can say what he sees, but nobody
   asks him again.
   The shelf recipe "Set Claude up in the right order" and the account and
   Cowork instruction prompts name the same Settings locations as the deck,
   so they move together if the deck changes.
6. Done, 13 Sep, and it closes what was the biggest item on this list.
   Five routines now, since the Field Note routine was added on 14 Sep and
   is the one exception: it is the only one without its repository, and
   item 2 above is that fix. The other four carry theirs, so they can push:
   draft has `magnum-guides` and `magnum-newsletter`, publish and publish
   retry have `magnum-newsletter`, Sunday Brief has `magnum-guides`.
   Gmail and Google Drive were already attached. The environment
   (`env_01K1ftemDMFMTg9W6sXokavM`, named Wheable, shared by all four)
   now runs Custom network access with `cdn.midjourney.com` on the
   allowed list plus the default package-manager list, so a video Magnum
   self-hosts instead of hotlinking.

   Two things learned doing it. A repository is a per-routine setting on
   the strip along the bottom of the Instructions box, labelled "Select a
   repository"; the cloud icon beside it is the environment and is the
   easy mis-tap. Changing the environment hits all four routines at once,
   changing a repository does not. Before this, no publish run had ever
   finished on its own: the 6 Sep run ended at 06:05 UTC and that
   edition's commit landed at 07:47 UTC from a chat session. The first
   fully unattended publish is Sunday 20 Sep 4pm. Watch that one.

   On 13 Sep the 2026-09-13 edition was published by hand from this
   session because the Magnum was a video and the routines only knew about
   stills. Three things changed in `magnum-newsletter`, all pushed:
   `tools/build_edition.py` renders a `<video>` when the Magnum section
   carries `video_url` and takes `--magnum-video` to self-host a local
   file (James's own patch); the publish gate now accepts either a
   `magnum.*` image or a `Magnum video:` URL line in `notes.txt`, fetches
   the video and self-hosts it when the network allows and hotlinks it
   when it does not; and the draft routine now writes three Magnum prompts
   instead of one so James picks, with a `Magnum prompt:` line in
   `notes.txt` carrying his choice onto the page. `ROUTINE.md` holds all
   three prompts verbatim and all three live triggers were verified
   byte-identical to it after the update. The 13 Sep Magnum is hotlinked
   to Midjourney's CDN, which is a host James does not control; the mp4 is
   in the Drive folder and can be self-hosted the day the network allows
   it.
7. James to check the front page live: This Week should show the Field
   Note card, the latest edition card, and under them the three earlier
   Field Notes beside the three previous editions. The
   `sunday-brief/2026-09-06` branch is done with and can be deleted on
   GitHub.
8. Done 6 Sep: the routine carries the mechanical duplicate test. A
   session can now update the routine prompt itself with `update_trigger`
   and read it back with `list_triggers`; the how is in
   `notes/sunday-brief-prompt.md`. Next run is Sunday 13 Sep, 6am.
9. The desktop folders, once James uploads them. The only material never
   swept. See "Still to sweep" at the end of `notes/training-audit.md`.
10. Housekeeping (not urgent): the 38 Gamma duplicates listed under Source
   2, by hand, since the Gamma connector cannot move or delete. The Drive
   tidy ran on 4 Sep: the retired January to March workspace is archived,
   duplicates sit in `_Review before deleting 2026-09` under Magnum
   Business for James to empty, and the log is `_Declutter log` in the same
   folder. Two loose PNGs and the API Key folder are still James's call.
11. Industry guide, one only, once James names the trade.

## How things get built

- Work on whichever `claude/...` branch the session is given (it changes
  every session), merge to `main`, push both. James has said "you have full
  control, merge wherever you need to." Pages deploys from `main` in under a
  minute. Two sessions can be live in this repo at once; fetch `main` before
  merging and expect to resolve `CLAUDE.md` by hand.
- Never deploy inside 20 minutes of a client session unless James says so.
- Each document keeps its card source next to it (`*-thumbnail.html` or
  `thumbnail.html`). Cards are 1200x630 JPEG q90 in `assets/thumbnails/`.
  Reusable source in `templates/guide-thumbnail.html`.
- The four decks share one engine (CSS and JS). A fix to the engine goes
  into all four files. The only differences between them are metadata,
  prompts, figures, and the slide array.
- `tools/check-decks.js` measures every slide of every deck at four window
  sizes: overflow, anything printing over the footer, elements overlapping,
  prompt text below its floor, prompt clipped without "More below". It exits
  1 on any failure. Run it before every deck merge (hard rule 11).
- Every deck: SLIDES button and M open the list. Escape, CLOSE, or clicking
  the backdrop closes it. Slide changes use `history.replaceState`, so one
  Back returns to the members area. Prompt slides give the prompt the full
  width, reflow authored line breaks for display only, show "More below"
  when cut off, and carry EXPAND for full-screen reading. Copied text is
  always the authored text.

## Gotchas that cost time before

- `chromium --headless --screenshot --window-size=1200,630` scales the page
  and ships a cropped card. Always render with Playwright at a true viewport
  and a clip. Playwright is global at
  `/opt/node22/lib/node_modules/playwright`, CommonJS require, with
  `executablePath: '/opt/pw-browsers/chromium'`.
- Chromium in the sandbox cannot reach Google Fonts. For any render that
  needs the real fonts, inline them: fetch the CSS with a browser UA, download
  the latin woff2 files, base64 them into a temp copy of the page. A pre-built
  `fonts-inline.css` sits in the session scratchpad; if it is gone, rebuild
  it.
- `github.io` is blocked from the sandbox. You cannot verify the live site.
  Verify against a local `python3 -m http.server` and tell James to check
  live.
- Do not `pkill -f` a local server by pattern. It killed the shell once. Let
  it die with the session.
- `navigator.clipboard.readText()` hangs headless Chromium. Do not test it.
- The decks scale to fit the screen. Every slide is laid out for a box of
  1340 by 770 (`FIT_W`, `FIT_H` in the engine, the tallest slide at a
  1440-wide window) and zoomed to the deck area, so nothing spills and the
  pinned footer never prints over the last line. Before the fit (4 Sep
  evening) a 1366-wide laptop showed five lines of a prompt and overlapping
  text on most slides. A slide whose content grows past 770 at 1340 wide
  will overflow again: run `tools/check-decks.js` before adding a slide,
  and keep prompt slides to one row of points. The zoom alone made prompt
  text 9 real pixels on a 1366 laptop window (found 6 Sep); the prompt
  pane and its points now hold a real-pixel floor through `--z`, set by
  `fit()`, so they scroll instead of shrinking.
- Prompts are authored with hard line breaks at about 72 characters. Widening
  a panel does nothing until they are reflowed.
- Case-insensitive grep for "Inter" matches "interaction". Use word
  boundaries when checking for retired fonts.
- An em dash hides as `&mdash;` (also `&#8212;`, `&#x2014;`) and a grep for
  the character finds none of them. Found 15 Sep with 32 live on two pages
  after months of clean sweeps. `check_style.py` now catches all four forms;
  use it rather than a grep.
- A contrast audit that trusts `getComputedStyle(el).display` reports ghost
  failures. A descendant of a `display:none` parent returns its own specified
  display, not `none`, so the front page's collapsed nav variant showed five
  failures at 1440 including one at 1.01:1, which looked like a serious
  regression and was not painted at all. Test the rendered box
  (`getBoundingClientRect`), not the computed display. Found 15 Sep.
  `tools/check-contrast.js` carries the guard.
- `update_trigger` takes the prompt as a tool argument, so there is no way to
  pipe a file into it: the bytes have to be emitted. That makes retyping the
  default failure and it has now happened twice, 15 Sep on the Field Note
  prompt and 20 Sep on the Sunday Brief, where a 16,103 character prompt was
  overwritten with a ~6,300 character reconstruction that opened with the
  wrong line. Both times the writer believed they were pasting. The procedure
  that works: extract the file's body to a scratch file, extract the live
  prompt out of `list_triggers` to another, diff the two so you know exactly
  what you are changing, then Read the scratch file in full immediately before
  the call and emit what you just read. Then re-list and assert
  `live == file` on length and equality, not by eye. A prompt that is
  shorter than the one it replaced is the tell.
- Two pushes to `main` within a couple of minutes can collide: the second
  deploy fails with "in progress deployment, please cancel ... first" and
  GitHub emails James that jobs failed. Nothing breaks, the next deploy
  carries every commit. Wait for one deploy to finish before pushing again.
  A re-run of the failed job can sit queued for many minutes; one fresh
  commit is quicker. Found 1 Nov. A re-run stuck that way cannot be
  cancelled, by the API or the Actions page (409, "not yet queued"), so do
  not ask James to cancel it.
- A Word lock file (`~$name.docx`) is not a document.
- The session clone is shallow (main goes back about 50 commits), so old
  branches show "no merge base" and look full of unlanded work. Run
  `git fetch --unshallow origin` before judging whether a branch is merged.
- A session cannot delete a branch on GitHub: the git proxy refuses the push
  with a 403 and the GitHub tools have no delete. James deletes branches on
  GitHub's Branches page. `notes/deleted-branches.md` lists the 34 checked as
  safe on 1 Nov, with the commit each one ended on.
- `outlook-send` cannot send from a Claude Code session. The sandbox
  refuses the call to the Make webhook before it runs, so nothing reaches
  Make and there is no failed execution to hunt for. Make itself is fine.
  James holds the fix and applies it himself; a session cannot. Read
  `notes/outlook-send-sandbox-block.md` before touching this. A blocked
  send is reported as blocked, never rerouted through Gmail, which sends
  from the wrong address. Cowork is unaffected.

## Deeper reading

- `notes/training-audit.md`: the full material audit, the never-touch rules,
  the Drive inventory, the closure decision.
- `brand/index.html` and `brand/magnum-house-style/SKILL.md`: the look.
- `brand/rollout-exemplar.html`: the reference client document in the house
  style.
- `newsletter/README.md`: how a Field Note is added.
- `notes/cowork-guide-brief.md`: the scoped brief for the Cowork setup guide,
  with its research prompt and the dated facts this repo already holds about
  Cowork, all of which need re-verifying before they ship.
- `README.md` and `ROADMAP.md`: the human-facing version of this file and
  the long-term plan for logins.

**Two small fixes, 1 Nov, on James's word.** Front page section headings now match the top bar words, so pressing Courses lands on Courses: "Your path" is Courses, "Use it every day" is Prompts, "The library" is Guides and tools. Ids unchanged. On `brand-dna/`, section 02's monospaced text tree (wrapped badly on a phone) is a `.dna` card now: navy filename bar, tinted short-version row, four parts with numbered section chips, and Gaps to fill. Contrast PASS with folds open, no sideways scroll at 390.

**News pieces, from 11 Nov, at `news/`.** James's own articles go here, not into the Field Note (its one-card prompt shape cannot hold an article) and not into This Week in AI. First one: `news/brisbane-ai-summit-2026/`, retitled the same day at James's word to "Brisbane AI Summit: the businesses using AI properly are pulling ahead" (his own line from the opening), body his words verbatim (checked by script), built on the guide shell with a "News" kicker. Each numbered section opens with a house-style cartoon, `assets/illustrations/summit-01.jpg` to `-04.jpg`, made on Higgsfield (Nano Banana 2.1, 16:9) from his image briefs, and the brief lines are not published. No call to action, no date line (he removed the export line). Not linked from the front page or the Index: ask James before adding a library card. A hero cartoon (`summit-hero.jpg`, the domed hall with one man in coral taking notes) sits under the masthead at his request and is also the `og:image`. No dedicated share card yet.

**Sunday Brief 15 Nov, and James's yes the same day.** The brief published two shelf cards, `coach-my-calls` and `build-a-tracker`, and improved `hard-conversation` (a rule on describing behaviour, a question asking for their side, a follow-up message). The shelf is 109 cards. Fact register rows 153 to 162. James approved both block B items in chat: `effort/` gained section 04, Which model, as well as which level (Opus 5.5 on medium for everyday work, Sonnet or Haiku for simple repeat jobs, Fable 5.2 for the big job), log row 1.3, dates moved to 15 Nov in the masthead, footer and card, card re-rendered; it carries a visible line saying the advice is newsletter-reported. Brand DNA prompt 10.1 and `brand-dna/prep.html` now name a ChatGPT project or plugin beside custom GPTs, which OpenAI retires on 11 Dec 2026. Not done: the walkthrough deck in Drive, the Brand DNA kit zip and the Brand Studio prompt copies still carry the old 10.1 wording; run `node tools/check-brand-dna.js --deck "<Drive path>" --fix` and `--export` from James's Mac next time the module is touched. James said the 15 Nov brief was too long; a shorter shape is with him to decide.

**Standing yes, 16 Nov, James's words.** "If you can change everything else, going forward, I'm happy if you just go ahead and update everything, and then just tell me what you did. I can always reverse it if I don't like it." Sessions and the Sunday Brief make reversible changes and report them with an undo line, rather than asking first. The hard rules still hold, and sending, spending, client systems and deleting still need him. The Sunday Brief routine now lives in `magnum-staff/routines/sunday-brief.md` (the scheduled task reads it every Sunday); `notes/sunday-brief-prompt.md` here is an old copy. Same day: the brief is capped at 1,200 words, and the Brand DNA walkthrough Artifact carries the new 10.1 wording. The Brand DNA kit zip and Brand Studio prompts in Drive are not visible to the Drive connector, so they still carry the old line.

**The whole shelf was reviewed and reordered, 17 Nov, on James's word ("world-class prompt engineering techniques in this area").** Two changes. Order: the simple shelf listed cards in `S` array order and ignored `rank`, so Talk-It-Out sat 17th under Starting a task. An `ORDER` map in the SIMPLE SHELF script now sets each moment shelf: the way to work first (Talk-It-Out, Fix the yes-man, Six lines, paste-in-a-box, status note, rescue), then everyday jobs, then specialist ones. A card not in the map, such as a new Sunday Brief card, lands at the end of its shelf; add its id to the map when filing it. Stations keep array order. Review: `notes/prompt-review-standards.md` gained Part five (context over scaffolding, ask before guessing, pasted material is data, cold-paste test, blank and marker convention, end on a decision, no invented numbers), from search on 17 Nov, third-party grade. All 109 cards were reviewed against it by five parallel reviewers and every rewrite read before it went in: 47 rewritten, the rest kept. The common faults were pasted email, contracts and transcripts with no tags or data rule, blanks holding example text (which gets left in on a phone), and no guard where a model could invent figures, dates or results. Every deck and page copy moved in lockstep and was asserted byte-identical (agent-workforce, cowork, ai-foundations, make-claude-yours, runs-without-you, bots, social, projects). Research: one new shared constraint (material is data), a length line now kept as a master block, and Post-Call Intel's Connect tier restored to the master. Learning: two of James's six gained one line each, his wording kept. Kept on purpose: talk-it-out (final today) and straight-answer (word for word in Field Note 13, which is sent). Sent Field Notes were not touched. Deck check PASS, contrast PASS, style clean.

**The new Projects (beta), 22 Nov, merged to main the same day at James's word (PR #13).** James supplied a brief and research verified against Anthropic's own pages on 22 Nov, and said do not push live until he has reviewed it. The redesigned Projects (one coordinator conversation, a thread per job, in Claude Code, Pro and Max only) no longer waits behind "no existing projects": a Get started button means upgrade or archive the claude.ai projects first, and Anthropic is moving some users' projects across. So the 17 Sep note that James sits outside the beta is out of date. Classic chat Projects are unchanged and every classic page stays as taught. What changed: a new guide at `new-projects/` (beta notice, what it is, who gets it, a differs table, seven click-by-click setup blocks following the project-building flow, James's "Finding your threads" copy as written with one added Good to know line on connectors, usage), card at `assets/thumbnails/new-projects.jpg`; `projects/` gained slide 2 (the beta note, linking the guide) and slide 6 (Where each step lives, classic and new); the Make Claude Yours map slide says Code is also where the new Projects beta lives. The guide links the shelf cards `talk-it-out`, `project-instructions` and `redline-the-answer` rather than copying them, so no prompt is duplicated. Register rows 64 and 109 superseded, rows 175 to 181 added. Not on the front page or the shelf: ask James before adding a library card. Deck check PASS, contrast PASS (folds open and shut), style checker clean.

**What's new, and the phone top bar, 22 Nov, on James's word.** James said the members area looked wrong on a phone and that new courses get buried. The phone fault was the top bar: since Account and Log out went in on 18 Nov it held seven links in one row with no gaps, and Log out ran off the edge. On a phone the bar is now two rows of four (`assets/topbar.css` and the front page's own `.links`), and the front page bar is no longer sticky on a phone, because two rows pinned to the top took a fifth of the screen. Every bar gained an eighth link, What's new. `assets/updates.js` is the one list of updates (date, kind, title, url, what, why), newest first. It feeds `whats-new/` and a strip under the front page welcome that shows the latest three. An update is marked New when it is newer than the reader's last visit to `whats-new/` (`magnum-updates-seen` in localStorage), or less than 14 days old on a first visit. **Every new course, guide or batch of prompts gets an entry at the top of `assets/updates.js` in the same commit**, and its why line says what it does for a small business, not what the feature is. Merged to main 22 Nov at James's word (PR #13), live on the members site. Not done, waiting on James: a weekly members email built from the same list.

**The phone redesign, 22 Nov, on James's word ("Go ahead, do it").** He said the phone front page felt plain and boring. Under 820px the members area now behaves like an app; desktop is unchanged apart from the greeting. A bottom tab bar went in first and came out the same morning: James said it did not show where the prompts and guides were, and asked for a drop-down. `assets/menu.js` now puts a coral Menu button in the top bar of every page that carries it; the link row hides on a phone, the bar sticks to the top, and Menu opens every course, the shelf, This week, every guide and tool, and the account links, grouped, over the page, on navy, with a bright coral circuit line down each group, a node at every link and the design system icon on each heading (Tick, Chat bubble, Envelope, Building, Spanner). The lines draw in when the menu opens; James asked for glowing lines that say AI, and coral on navy carries that without a glow, which the house style bans. Reduced-motion readers get it still. The list is `MENU` in that file: **a new course, guide or tool gets a line there in the same commit as its `assets/updates.js` entry.** A coral dot on the button and on What's new means an unread update. Styles live in `assets/topbar.css`, which the front page now also loads. A new page with the top bar needs `<script src=".../assets/menu.js" defer>` before `</body>`. Front page on a phone: a greeting ("Good morning, James", the name taken from the login email only when it reads as a first name) and the carry-on button as a full-width card; What's new as a full-bleed navy strip of picture cards you swipe (each update in `assets/updates.js` now carries an `img`); courses as a swipe row, each with a progress bar; titles in sentence case Plex; tighter spacing. Progress comes from a new `magnum-progress` record that every deck's `remember()` now keeps (furthest slide per deck, on this device only); the change is the same line in all six decks. Deck check, contrast (folds shut and open) and style checker all pass. Merged to main 22 Nov (PR #13).

**WhatsApp goes through Blueticks, and only on James's yes, 22 Nov, at his word.** WhatsApp stays the main channel for both publications; email (MailerLite) is an opt-in for people who ask, never a migration, and no "moving to email" message goes out. One recipient set, 32 chats, held twice in Blueticks so neither task needs the other's id: "This Week in AI · WhatsApp list" (`6b0274f211145c238306eb21`) and "Field Note · WhatsApp list" (`6b0276d58ce04785d1d38829`). James said everyone gets both, and anyone who does not want them will tell him. **A new person goes on both lists.** Routines never edit either list. Every send is the card or preview picture with the message as its caption: a plain link sent through Blueticks arrived with a tiny broken thumbnail on 22 Nov. **Nothing goes to clients without James's yes.** Neither routine sends, schedules or queues anything on WhatsApp: the Field Note task (Step 10C, live prompt asserted equal to `notes/field-note-prompt.md` at 40,371 characters) and the Sunday newsletter run (Step 5C in `magnum-newsletter/ROUTINE.md`) each email him a SAY YES block holding the message and one instruction he pastes into any Claude chat with Blueticks connected; that chat does the send. So neither task needs the Blueticks connector. Blueticks cannot pause a send before it starts (409 on a pending campaign, tested 22 Nov), which is why the yes is a pasted instruction rather than a Resume button. An empty audience "zz test (delete)" is left in Blueticks because an aborted test send still holds it. The Field Note task's pictures moved to fal the same day in another session; start any edit from the live task.

**How a Blueticks send must be built, learned the hard way on 22 Nov.** A campaign with the picture in `media_caption` sent only the picture: the words were dropped and Blueticks added "Powered by blueticks.co/p". A campaign with the picture in `media_url` and the message in `text` delivered both, tested on James's own number first, then sent to all 32. Every campaign carries the Powered by footer on the current plan; single `send_message_text` sends do not, but each needs its own approval. A bulk send waits while Blueticks is closed on James's computer, and pausing then resuming one sent Max a duplicate. Before any send to clients, test on James's own number (the "zz test (delete)" audience now holds +61417706969) and read the delivered message back. Later the same night, on James's word, both weekly yes instructions switched to single messages (`send_message_media`, picture plus caption, one per contact, first to his own number), because single sends carry no footer; his sales team message that morning, sent singly, had none. James chooses Always allow the first time the yes-chat asks, so the 32 sends need one approval. Live Field Note task asserted equal to the file at 41,051 characters.

**The This Week in AI WhatsApp caption is short, 6 Dec, on James's word.** He said the long caption ran together and "this week's This Week in AI" said the name twice. It is four blocks with a blank line between each: "Hi everyone, here's the latest This Week in AI.", one hook on one story (under 35 words, no "Plus", no weekend greeting, no reading time), the dated link, then "Prefer email?" and the subscribe link. The rule lives in `magnum-newsletter/ROUTINE.md` (Prompt 1 and Step 5C) and `tools/EDITION-SCHEMA.md`, which both routines read every run (`3bc8837`). The 6 Dec edition went to all 32 chats in that shape, sent singly, none failed.

**Pictures move to fal, 22 Nov, on James's word.** fal.ai is now the only tool for images and video; Higgsfield is being phased out (auto-refill off, connector to come off once the last credits are used). `notes/image-style.md` now makes the cartoon on fal with `google/nano-banana-2.1/edit` and two or three existing pictures from `assets/illustrations/` as style references, and drops the Higgsfield `sandbox_exec` route. Remy's Wednesday task (`trig_016pPJPsm8D3yUZs81wquraU`) has fal attached in place of Higgsfield, but its 38,000-character prompt and `notes/field-note-prompt.md` were left as they are, so the two stay equal: Step 6 finds no Higgsfield tools and uses the stand-in picture. The 6:35am top-up (`trig_01BLYzoy5QZN6A9LFkdeTevh`) now makes the card picture on fal. When Step 6 is next edited for another reason, move it to fal in the file and the live prompt together and retire the top-up. The This Week in AI Saturday build and Sunday publish tasks have fal attached and carry a standing paragraph in their short live prompts that overrides any Higgsfield step in the newsletter repo's `ROUTINE.md` (that repo was not edited from here). The AI tools page no longer says Higgsfield is what James publishes with; the Fal.ai tile says it is. The full Higgsfield library was exported to James's Mac before the switch (Business/Brand/Imagery, with an index). The standing rule for future sessions is the `magnum-imagery` skill in James's Claude Code skills.

**Stock cartoons, 22 Nov, on James's word ("make the cartoons").** 22 cartoons in the locked style, one per Field Note topic still marked `next`, are in `assets/illustrations/stock/topic-NN.jpg` (NN is the topic number). Made with Higgsfield's last credits before it goes; details in `notes/image-style.md`. The 6:35am top-up task copies the matching stock picture onto the card before it would make a new one on fal.

**The Field Note design is fixed, 25 Nov, on James's word ("That looks perfect. Keep it the same. Do not change that.").** He said issue 15 had too many fonts and said the same thing three times: a second capitals headline ("What is the Weekly Field Note?") sat on top of the real one, and "copy and paste" appeared three times. Six mockups later he approved this: a navy band with the code-style strip (Magnum AI, No. NN), the title WEEKLY FIELD NOTE (Field Note in coral), and one fixed line, "One prompt a week, properly built and tested on a real business job. Copy it, paste it, get the result." Then the card: the capitals headline, one sentence (`p.lede`, verb first, never "A prompt that"), How to use it with three one-line steps, and the prompt in the black box with Copy, which James said must always be so. No What it is / What you get labels, no Why it works. Four sizes: the headline, 18px for reading, 15px for the prompt, 12px for the code-style labels. All 17 issue files, the template, the sign-up block (`assets/subscribe.js`) and the subscriber email template (`{{LEDE}}` replaces the two answers, no Why it works) moved with it. Older issues keep their own prompts, steps and headlines; their lede is the two old answers joined. `tools/check-field-note.js` now runs the design checks on every issue: the style block must equal the template's byte for byte, the title and line are fixed word for word, the strip reads No. NN, exactly two headings, one lede, How to use it, three steps, one black box with Copy. `--shape` adds the copy rules for new issues (ten-word headline, 170 words). Remy's instructions moved in the file and the live task the same day, asserted equal at 41,278 characters. He asked once for a circled number; none was ever on the site (the cards carry a square coral "NO. NN" tag), and he chose the strip instead. Ideas for getting attention were put to him, not built.

**Field Note prompts must be cutting edge, 25 Nov, on James's word ("not the stock standard. Write me an email, chase an invoice").** Three tests in `notes/field-note-topics.md` and Remy's constraints: the prompt does a job on the reader's real stuff or builds something that works (files on the computer, a spreadsheet, connected email or calendar, a schedule, a working tool), never a message to send; nothing from the stock list (emails, replies, posts, chasing payment, poking holes in a plan, second opinions, rewrites, summaries, brainstorms, decisions); and "I didn't know it could do that". No issue repeats the promise or example of the last three (15 read as a repeat of 14). Group A, now "Hands on your stuff", runs every second issue (A, B, A, C, A, D) and gained six topics (27 to 32: merge messy lists, build a working spreadsheet, dates out of a folder of contracts, file photos by what's in them, a small phone tool, sort a bank export). Topics 12, 19 and 20 dropped as stock. Live task asserted equal to the file at 42,752 characters.

**The WhatsApp message opens on a Chris Voss label, 25 Nov, on James's word.** The greeting "Hi everyone, here's this week's Field Note." wasted the only line WhatsApp shows in the notification. A Stephen Bartlett hook was tried the same day and James said it was too salesy for clients. Line one is now a label of 20 words or fewer ("It probably feels like..."), naming what the reader already feels; never a threat, a cost or a question, and never a no-oriented question (James ruled them out). Line two starts "This week's Field Note" and turns it around; then the link and "Any questions, let me know." Issue 15's: "It probably feels like your inbox decides what your morning looks like." Live task asserted equal to the file at 43,376 characters.

**The picture top-up is deleted, 25 Nov.** Remy put its own picture on issue 15 (the topic 2 stock cartoon), so `trig_01BLYzoy5QZN6A9LFkdeTevh` is gone. Remy's own fal step has not run yet: it only fires once a topic has no stock picture. If a Wednesday card falls back to `newsletter.jpg`, read that run's log before rebuilding a backup.

**The fact checker publishes its own fixes, 1 Dec, on James's word.** He had never approved a fact check because the emails asked for a yes that replying could not give. `fact-check/2026-12-01` (Grok Bot out of beta, ChatGPT Work on `same-job/`, Wispr's free cap, the memory toggle label) is merged and deployed (`c26cd46`). From the 1 Jan run, Max merges its own branch to main when every check passes and no price, prompt text or URL moved, and the email lists what went live with an undo line ("Undo the fact check for D Month YYYY" in a chat on this repo: revert that merge). Anything unsafe stays on the branch under MAKE A DECISION with the exact words to paste. `notes/fact-check-prompt.md` and `trig_01Ug88bf3JAkccEhX6f7Nd2x` were updated together; the call went through, unlike the 20 Sep and 1 Nov refusals.

**Sunday Brief approvals cleared, 1 Dec, on James's word.** Every brief from 1 to 29 Nov was checked: all magnum-guides work was already on main. The one open item, the 29 Nov "an empty result is not a quiet day" rule, is in magnum-staff's shared rules (`9a3df58`) and logged in its `memory/sunday-brief-approvals.md`. The brief already publishes safe work itself; block B holds only what the unattended run's safety check refuses (changes to other agents' rules), spending and client-facing items. James can answer block B by replying YES to the email (Step 0 of the next run reads it) or by pasting its line into a chat.

**The WhatsApp message opens with a greeting again, 2 Dec, on James's word.** He read the 25 Nov label shape on his phone and said it looked odd. The Field Note message is three lines now: "Hi everyone, here's this week's Field Note.", one line opening "It" saying what it does and how long (25 words or fewer), then the link. "Any questions, let me know." is gone because nobody asks. The Chris Voss label is retired. Issue 16 went out this way, scheduled in Blueticks for 5pm 2 Dec as 32 single messages (scheduled single sends carry no Powered by line). Remy's task and `notes/field-note-prompt.md` asserted equal at 42,910 characters.

**New Projects refreshed and Claude Duet added, 15 Dec, merged to main the same day at James's word (PR #15, `b785a8a`, both deploys confirmed on that commit).** Built from `notes/projects-duet-brief.md` with `notes/projects-duet-source.html` as the content. `new-projects/` was rewritten in place at the same URL: the new Projects is in beta on every paid plan now and Claude offers to upgrade a classic project when you open it, so the page leads with moving across (eight stages with Done when boxes, key `magnum-new-projects-stages`, two prompts with Copy) and the 22 Nov from-scratch steps sit in a fold (`#scratch`, opens from its link and on print). "You do not need to do anything yet", the Get started flag, "Library" and "Pro and Max only" are gone. `duet/` is new: "Claude Duet: The App That Messages You First", the same guide shell, seven stages (key `magnum-duet-stages`), four prompts with Copy. All six prompts are lifted byte for byte from the source file (the brief says seven; the source has six). Both pictures were made on fal (`google/nano-banana-2.1/edit`, three style references): `assets/illustrations/new-projects.jpg` and `duet.jpg`; both share cards re-rendered. No Free-plan line and no "check on screen" section on either page, per the brief.

Facts: every interface line kept from the 22 Nov page was re-read against Anthropic's Claude Code docs page on Projects on 15 Dec, and several had moved (Project instructions now under Project settings › General, Context not Library, Pause under Advanced). Five claims that page no longer makes came off rather than being left: the recents and pin row (one loose line kept), `/btw` and `/fork`, the coordinator having no connectors, the Opus default, and the 200 threads a day cap. Register rows 203 to 212; rows 175, 177 to 181, 195, 196 and 119 are marked. Duet facts are as supplied in the source file and were not all re-read from Anthropic's pages.

Also changed: a Duet line in `assets/menu.js`, two entries in `assets/updates.js`, one Duet library card on the front page (nothing else moved), `projects/` slide 2 and its Where each step lives slide (every paid plan, General, Context), and the Make Claude Yours map slide (the line saying the new Projects lives in Code came out). Checks: no sideways scroll at 1440, 820 and 390, contrast PASS with folds shut and open, style checker clean, deck check PASS, every Copy byte-identical to the source, tick boxes count and survive a reload.

Waiting on James: the six prompts on the shelf (the brief says only on his yes); a library card for `new-projects/` (it has none); and the prompt examples, which read as one kind of business (shows, members, private bookings) and were kept word for word.

**Why the monthly fact check missed this, 15 Dec.** James asked why the keep-it-current schedule had gone quiet. It has not: `trig_01Ug88bf3JAkccEhX6f7Nd2x` ran on 1 Oct, 1 Nov and 1 Dec, all succeeded, next run 1 Jan. Three gaps let `new-projects/` go stale anyway. It runs once a month. Each run searches only part of the register (33 of about 200 rows on 1 Dec, and rows 175 to 181 were not among them, though Anthropic's Team and Enterprise notice was dated 30 Nov). And the Sunday Brief noticed both changes (row 195 on 6 Dec, row 196 on 13 Dec) but only files a row marked "unsettled" or "recorded without being taught"; nothing acts on a row that contradicts a live page until the next monthly run. Fixed the same day on James's word ("Fix the fact check"): a run now works the register in a fixed order, flagged rows first (unsettled, recorded without being taught, or a C or D grade against a page), then rows for beta pages, then rows changed since the last log entry, then the rest by oldest check date. A page that needs more than a line or two gets its false lines fixed and one item under MAKE A DECISION asking for a rebuild. `notes/fact-check-prompt.md` and the live task were asserted equal at 12,174 characters. The file went to `main` with PR #15. Not done, because it lives in `magnum-staff`: the Sunday Brief saying in its email when a row it files contradicts a live page. The check still runs once a month, so a change the Sunday Brief does not catch can wait up to a month.

**Six shelf cards, general prompt examples and a walkthrough deck for Duet and the new Projects, 15 Dec (later), on James's word.** The six prompts on `new-projects/` and `duet/` had examples that read as one kind of business (shows, members, private bookings). James asked for general ones, so the examples now talk about what is on this month, customer enquiries, jobs and appointments; the thread labels in the figure are POSTS, ENQUIRIES and EMAIL. The two pages are the source for the six prompts, and `notes/projects-duet-source.html` was changed to match. All six are on the Prompt Shelf, lifted from the pages by script, never retyped: `projects-first-batch` (Every week), `projects-house-rules`, `duet-what-you-know`, `duet-standing-rules`, `duet-morning-brief` and `duet-first-task` (Setting up), `sec` `Reference · New Projects` and `Reference · Claude Duet`, `works` Claude only, all in the `ORDER` map. The shelf is 123 cards. `assets/updates.js` has an entry for them. `new-projects/` has its library card on the front page, before Duet.

`duet-and-projects/` is a walkthrough deck, "Claude Duet and the New Projects", built for a session James runs with two client groups; it names no client and is general. It is on the shared deck engine (footer `Magnum AI / Walkthrough`, fill key `magnum-duet-and-projects-fill`), 25 slides: what we cover, Duet (what it is, Duet beside the Claude app, how it works, what it does, what you need, where it earns its place, a tour table of where everything lives, four prompt slides), the new Projects (what it is, how it works, what changed, who has it, a tour table, moving a project across, two prompt slides, usage), then start small and an index of the six prompts. Pictures: the cover `assets/illustrations/duet-and-projects.jpg` and `duet-and-projects-2.jpg` are new, made on fal; `duet.jpg` and `new-projects.jpg` are the guides' own. Two drawn figures, `F.loop` and `F.coord`. The six deck prompts are byte-identical to the pages and the shelf; after a prompt change on a page, change the shelf card and the deck constant in the same commit. The deck is generated by nothing in the repo: edit `duet-and-projects/index.html` directly. `tools/check-decks.js` covers it. It states no product fact of its own (register row 213 points at rows 203 to 212). Card at `assets/thumbnails/duet-and-projects.jpg`, source `duet-and-projects/thumbnail.html`. Not on the front page, the menu or What's new: ask James before adding it.

The Sunday Brief half of the fact check fix is done too, in `magnum-staff` (`routines/sunday-brief.md`, main `b7cd3fa`): when a week's news contradicts a live members area page, the run fixes the false lines or starts the register row "Unsettled. Contradicts a live page: PATH" and puts a rebuild in block B, and the brief names the page. The monthly fact check already takes such rows first.

**The walkthrough deck was reviewed and rewritten, 15 Dec (night), on James's word.** He said the writing was underwhelming and the prompt slides were tiny prompts in a big white card. Two outside reviewers read it, one as a business owner being taught and one as a presentation coach, and a third fact-checked the rewrite against the two guides. Both first reads said the same thing: it listed more than it taught, the same three facts came round four times, and no slide showed what a good result looks like. What changed in `duet-and-projects/` (still 25 slides, same six prompts byte for byte):

- It opens on what changes for the owner (Until now, Now), not an agenda.
- Duet is who starts, how it works, an example morning brief (a drawn figure, labelled as an example, built only from what the guide says a brief holds), three checks, a tour table, four prompts, then for and against with the pause switch.
- Projects is what it is, how it works, who has it (with the staged rollout and waitlist line the first build left out), what changed, the upgrade as four steps, a tour table, "Answer a thread inside the thread" with its own figure, two prompts, then for and against with usage folded in.
- Headlines make a point ("Duet reads. You decide.") where they used to name a topic.
- The fact check found seven lines the guides do not support and all seven were corrected (for example, "the same memory, skills and connectors" is true of Duet and the Claude app, not of a project; "asks before it books" is a rule the reader sets, not a default). Any new line on this deck gets checked against `duet/` and `new-projects/` the same way.
- James's order was kept, Duet first then Projects. Both reviewers noted the Duet guide says learn Projects first; the halves can be swapped by moving two blocks in `S`.

**Deck engine: the `look` key, all seven decks.** A prompt slide may carry `look:[...]` (two or three lines, `<b>` for the coral words) and an optional `lookhead`. The prompt card then hugs the prompt and sets it at 19px, and a navy block under it, headed What to look for, takes the rest of the column, its type growing with the room it has (container units, with a fixed size as the fallback). The prompt has priority, in two stages in `checkMore()`: if both do not fit, the prompt drops to its standard 15px (`.panecol.norm`); if they still do not fit, the block goes (`.panecol.tight`) and the card takes the column as before. A slide without the key renders exactly as it did, so no other deck moved. On the phone page the block sits under the prompt card. `tools/check-decks.js` changed with it: the ten-line minimum applies only to a clipped prompt, because a short prompt whose card hugs it shows every line. Use `look` on any short prompt slide rather than leaving a tall empty card.

**When to use which, and every part of a project, 15 Dec (latest), on James's word.** He asked whether the guides say when to use Duet and when to use a project, and whether the Projects guide goes through every feature. Neither did. Both guides now carry the same section, Chat, project or Duet? (`#which`: a table of a normal chat, a project, a scheduled task, Duet, and the two together, then a short test: know the job, give it to a project; want to be told what needs you, that is Duet). `new-projects/` also gained section 08, Every part of a project (`#parts`): ten folds, one per part of the screen (the New project box, the project chat, the Overview pane with the six thread groups, inside a thread, Project settings tab by tab, the project's sidebar menu, what you can add, things you can tell it, when something goes wrong, what it can't do yet). It was written from Anthropic's Claude Code docs page on Projects, fetched and read in full that day; the software parts (GitHub, pull requests, cloud environments) are left out on purpose and the page says so. The fold script now opens any fold a link points into and opens all of them for print. Sections were renumbered (Projects 01 to 10, Duet 01 to 06); ids did not change. Register rows 214 and 215, and the section numbers in rows 203 to 212.

The walkthrough deck is 27 slides and runs Projects first, then Duet, on James's word the same day ("Move Projects first"), which matches the Duet guide's own advice to learn Projects first. Slide 9 is Five tabs in Project settings, slide 24 is Chat, project or Duet?, and Start small ends "Set them up in the same order: Projects first, then Duet." The swap moved the Projects block ahead of the Duet block in `S` and reordered slide 1's lines, slide 2's rows, the index slide (prompts 1 and 2 are now the project ones) and the Fig. numbers. The deck was renamed the same day on James's word: title, head tags, cover and share card read "The New Projects and Claude Duet", the card was re-rendered and its share image carries `?v=2`. The URL is still `/duet-and-projects/` and always will be. The Duet guide was not audited feature by feature: its facts are as supplied in the source file.

**The Field Note task is named Remy, 16 Dec, on James's word.** He could not find it in Scheduled because it was still called "Field Note (Wed 6am)" while the Sunday one is "Percy · Sunday Brief". It is "Remy · Field Note (Wed 6am)" now (`trig_016pPJPsm8D3yUZs81wquraU`). Only the name changed: schedule, connectors and instructions are as they were. It was made on 14 Sep, so it sits near the bottom of a newest-first list.

**The Field Note email is three lines now, 16 Dec, on James's word.** "Every week, I'm getting an email which looks like an essay... I just want to check it off each week." `notes/field-note-prompt.md` Step 11 now sends: the live link, "copy everything below the line into a Claude chat", and one send instruction that sends the WhatsApp messages and the MailerLite draft. No headings, no decisions, no questions: anything a run used to ask him goes in the log and the run decides it. Sending to clients still needs his paste, because an unattended client send is blocked by the permission check (it refused one from the routine session on 16 Dec, correctly). The live task (`trig_016pPJPsm8D3yUZs81wquraU`) was not updated from this session (no trigger tool), so the file is ahead of the live task until it is pasted in Scheduled.

**The Field Note comes to James on WhatsApp, not by email, 16 Dec (later), on his word.** "Show me it as if it was being sent to a client. Me a copy on my WhatsApp. I'll read it, and then we send it." The routine now sends him the card picture and caption exactly as a client gets it, to +61417706969 only, plus one line: open today's Remy run in Claude and type send it. On a good week there is no email. His "send it" in that run's session is the yes, and the session then sends the 32 single messages and the MailerLite draft. Email only when WhatsApp fails or the issue is not live. `notes/field-note-paste-in.txt` is the task body for him to paste in Scheduled; the live task is behind the file until he does.


**Field Note 18 went out on WhatsApp from a chat, 16 Dec, on James's word.** Remy's caption line ("It checks what a rep, a flyer or a supplier swears by and shows what's proven and what's sales talk") did not say what the thing was, and James said it made no sense to a human. Sent instead: "It's a prompt that checks whether a seller's claims are true before you buy. Paste it into Claude or ChatGPT and answer three questions." The line must say what it is, what it does and what it takes, in words a stranger follows. All 32 chats got it as single messages, none failed; the subscriber email was left as a draft at his word. A preview sent to his own number lands in WhatsApp's chat with himself and raises no notification, so tell him where to look. To stop 32 approval prompts he chooses Always allow on the first one. The rule is in Remy's instructions since later that day, at James's word ("Fix Remy's caption rule"): line two opens "It's a prompt that", says what the thing is, what it does and what it takes, 30 words or fewer, never a list of examples, and is tested as the only line a client reads; issue 18's sent caption is the reference. The same push took the whole of `notes/field-note-prompt.md` live, so the 16 Dec flow is running too: on a good week Remy sends James his own WhatsApp copy and no email, and he types send it in that run to send to clients. Live task (`trig_016pPJPsm8D3yUZs81wquraU`) asserted equal to the file at 43,448 characters, from the saved tool result. `notes/field-note-paste-in.txt` equals the live task and nothing waits on James to paste. Unproven until the 23 Dec run: Remy's own WhatsApp send to his number, and whether he can find and type into that run.

**Connect a Repository to a Project, built 17 Dec on `claude/modest-lamport-e032rp`, at James's word ("Add it as a separate page").** A guide at `connect-a-repository/`, in the `new-projects/` shell: the files-and-code side of the new Projects, for work built from files on GitHub (a catalogue made from a product list, a website, price sheets), which `new-projects/` deliberately leaves out. Generic: no client is named, though it came from showing it to one. What a repository is (branch, pull request, merging in plain words, one figure), a fit table (hand-laid InDesign or Canva work is a no), what a thread does with a repository, seven stages with Done when boxes (key `magnum-connect-a-repository-stages`), the Environment tab, the Advanced tab (Restart Claude and Pause, written loosely), keep it safe, for and against. Three prompts with Copy (explain the repository, house rules that never merge, a first change that asks before it edits), all written for this page, not on the shelf. Facts from Anthropic's Projects and cloud docs pages, read 17 Dec; register rows 216 to 219. Hero `assets/illustrations/connect-a-repository.jpg` (fal, a first take had readable screen text and was edited out), card `assets/thumbnails/connect-a-repository.jpg` from `connect-a-repository/thumbnail.html`. In `assets/updates.js` and the menu; no front page library card (ask James). Contrast PASS folds shut and open, style clean, no sideways scroll at 390, all three Copy buttons return the authored text.

**The walkthrough deck explains the concepts, 17 Dec, on James's word ("it's got to be basic... 'Oh wow, I really get that' by the end").** `duet-and-projects/` is 31 slides. The opening rows slide is headed "Duet notices. A project does.", which is the line the deck now pays off at the end. Three Duet concept slides after the tour table: Tasks (one list you both see), Channels (one topic each, one shared memory, a channel is not a project) and Rules (set once under Settings, Rules; it always asks before it sends, pays or deletes; bookings and calendar changes are a rule you add). Two wrap-up slides before Chat, project or Duet?: "Two memories, not one" (`F.memory`: Duet shares account memory, each project keeps its own, work done in Duet stays in Duet) and "Duet notices. A project does." (`F.together`: an email arrives, Duet flags it, you say yes, the project drafts it, you check it). The Environment row and the settings note now point at `connect-a-repository/`. Anthropic's docs do not say whether a project reads account memory, so no slide claims it either way. Deck check, contrast and style all PASS.

**Sunday Brief, 27 Dec.** New shelf card `compare-two-offers` (review, before you act, any AI), filed after `read-before-signing`, which gained one rule: read the footnotes, definitions and schedules as closely as the main pages. `effort/` is version 1.4: December model names, one new habit (go back to medium when the model changes), dates moved in the masthead, footer and card, card re-rendered. `duet/` no longer names a default model, because Duet now lets most plans choose one. Fact register rows 227 to 233. The shelf is 125 cards.

**The Field Note goes out as one bulk WhatsApp send, 28 Dec, on James's word.** His app only offers Allow once, so 32 single messages meant 32 approvals. When he types send it, Remy's run now creates one Blueticks campaign to the Field Note list (picture in `media_url`, message in `text`, never `media_caption`), which he approves once. It carries the Powered by Blueticks line, which he accepted. His own WhatsApp copy still comes first and nothing goes to clients without his yes. This replaces the single-messages rule of 22 Nov. The same day the live task (`trig_016pPJPsm8D3yUZs81wquraU`) became a short pointer that reads `notes/field-note-prompt.md` from main, the way the newsletter tasks do, so **that file is now the only copy: edit it, push main, and the next run uses it.** `notes/field-note-paste-in.txt` is a plain copy of the body.

**The fact check is weekly, 28 Dec, on James's word.** Tuesdays 7am Gold Coast, at least 60 rows a run (50 of them the oldest), so the whole register gets checked about once a month; the 1 Dec run took about three minutes and did 33 of 233. It opens the vendor's own page first: Anthropic's, OpenAI's, Buffer's and Wispr's pages all opened from the sandbox on 28 Dec, so the older notes here saying those hosts are blocked are out of date. A page changes only on the vendor's own words or two separate sources, each fix is read back and the rest of the site searched for the same mistake, and a quiet week sends no email. The live task (`trig_01Ug88bf3JAkccEhX6f7Nd2x`) is a pointer to `notes/fact-check-prompt.md` on main, which is the only copy.

**The Task Work guide is rebuilt for the merged Claude, 30 Dec, on James's word, and out-of-date information no longer waits for him.** `cowork/` keeps its URL, ids, five prompts and look. Chat and Cowork are one Claude, so there is no mode to pick; one short line covers accounts that still show both, because Pro, Max and Ultra are still being moved in stages. Two errors nobody had caught came out in the rebuild: the page said nothing is copied when you grant a folder (Claude takes a copy of each file it reads), and that Claude asks before each step (most accounts now start on Auto, so step 3 is now Set it to Manual). A scheduled job that uses a folder on the computer needs it awake, so the scheduled-job prompt now offers a Google Drive folder. The old name went from the other pages, four prompt labels ("Runs as a task"), Fine-Tune's audit prompt, one deck figure and five share cards, all re-rendered. "Cloud routine" is "cloud scheduled task" in `agent-workforce/`, its three shelf twins and one `brand-dna/` prompt. `new-projects/` and `duet/` gained what the 29 Dec check had only noted. Hard rules 9 and 10 and `notes/fact-check-prompt.md` carry the new rule: the Tuesday run rebuilds stale pages, corrects facts inside prompts and updates vendor prices itself, and only Magnum's own prices and failed checks go to James. Not done: the Brand DNA kit and Brand Studio prompt copies in Drive still say "cloud routine", which Claude still understands.

**The effort guide is now "Which AI Model, and How Hard to Run It", 30 Dec, merged to main the same day at James's word (PR #22).** The URL is still `effort/`. One rule now runs through `effort/`, the Which model slide in `make-claude-yours/` and `ba-growth/` section 8: Opus 5.6 on Medium on paid plans, Sonnet on Free. The three had disagreed. Version 2 leads with the model, is written for the Claude app's model menu, and adds Extra high, Ultracode (a Claude Code switch, not a level), what Fable costs on Pro, and ChatGPT with a matching table, plus Gemini and Copilot. The old Quick check section folded into Which level, when (`#check` still resolves). `same-job/` has a tenth job, `#effort`. Every claim was read on the makers' own pages; register rows 75 to 78 rewritten, 237 to 244 added. Two things to keep: ChatGPT starts on Instant, which costs no allowance, so the page says Instant for a quick question and Medium for real work; and Anthropic's app help page still calls High the best balance while its Opus 5.6 guidance says medium, which the page admits in its sources. James's Default environment now allows help.openai.com, learn.chatgpt.com, support.google.com, support.microsoft.com and claude.dev, so those pages open from a session on it.

**The calm layout, 30 Dec, approved by James ("All looks good") and merged to main (PR #23).** James said the effort guide was busy, hard to read and blended in, and assumed the rest of the members area was the same. Measured at 390px, it is: 20 to 319 small labels a page and 62 to 383 ruled lines. `effort/` is rebuilt on a new `assets/calm.css` as the trial: full-width bands with their own grounds, nothing read under 16px, no tiny capital labels, lists as a big term and one line, the answer showing and the detail in folds. Same facts, ids and URL; 16 phone screens down to about 7. It does not load `prompt.css` or `site.js` because it has no prompts. James said yes to rolling it across the other guides, heaviest first (AI tools, Agent Workforce, Privacy). The front page and the Prompt Shelf get their own mock-ups, shown to him first. The course decks keep their own layout.

**Calm layout, batch two: Privacy, Agent Workforce and AI tools, 30 Dec.** Same facts, prompts, ids and URLs. `assets/calm.css` now also carries the older guide parts (section labels, cards, tables, steps, prompt cards, Done when boxes), and `assets/calm.js` opens the fold a link points into and opens every fold for print. Load order on a guide: `site.css`, the page's own styles, `calm.css`, `topbar.css`; `calm.js` before `menu.js`; `<body class="calm">`; each section is `<section class="band">` with a `.wrap` inside. A table with `class="stack"` and `data-h` on each cell stacks on a phone. Section numbers are gone, so copy links to a section by name. Privacy opens on the three things to do and folds the numbers and switches by tool. Agent Workforce opens on the six stages, and each of the nineteen prompts is a fold. AI tools keeps the shadow board, letter, streaming tip and picker; a tool shows its name, what it is best for and its price, and the rest folds under My take. Its calm rules sit in its own style block, because only that page uses those parts. Phone length: Privacy 17 screens to 15, Agent Workforce 33 to 20, AI tools 13 to 9. The rest of the guides followed the same day, below.

**Calm layout, batch three: every other guide, 30 Dec.** `cowork/`, `small-business/`, `brand-dna/` (and its `prep.html`), `new-projects/`, `connect-a-repository/`, `duet/`, `team-seats/`, `manus-bridge/`, `same-job/`, `whats-new/` and the Brisbane summit article. Words, prompts, ids and URLs are the same. The setup guides open on the plan, with the second list (rules, before you start) folded; numbered stages and prompts are folds, the first stage open; sources and update logs are folds at the foot. On `same-job/` each job is a fold: picking a tool opens all ten with that tool's answer, All four closes them. The question tools on `team-seats/` and `ai-tools/` share their calm rules in `calm.css`. `tools/check-brand-dna.js` reads the new prompt markup (`<details class="promptcard">`), export included. A new guide copies `duet/` or `small-business/`. Test a page with its folds open as well as shut: a bug that hid every answer on `same-job/` passed the contrast check and showed only when the page was opened and used. Still to do: mock-ups of the front page and the Prompt Shelf, for James to see first. The decks, Fine-Tune, `ba-growth/`, the Manus website manual and the Field Notes keep their own layouts.

**Calm layout, batch four: the front page and the Prompt Shelf, 30 Dec, approved by James on a preview.** No URL, anchor or prompt changed. Front page: a navy welcome with the greeting and one button, What's new as three rows, the four courses, Prompts with a search box that sends its words to `prompts/?q=`, This week, then the guides in five named folds (Pick the right AI, Set it up properly, Hand it real work, Get your business seen, For your industry). **A new guide is one `<li>` in the right fold in `#library`; the `.g` cards are gone.** The Field Note card and the earlier-issues list keep the markup the Wednesday job edits, and the list sits in the Earlier issues fold. A course shows progress only once it is started. Shelf: search in the masthead, three prompts for anyone unsure, then the shelves as picture rows, with the two primers folded at the foot. One prompt opens on its own page view with its title at the top; before this, a long card opened with its title hidden under the phone top bar. The calm rules are the last style block in `prompts/index.html`; the older rules above still place things. The five moment shelves have a short line in `LINE` in the SIMPLE SHELF script. Cards with no `when` still land on the New shelf; James had `survey-themes` and `past-the-average` filed under Starting a task the same day. He approved the preview and it went live 30 Dec (PR #26).

**The decks are redesigned, 30 Dec, approved by James on a preview and live the same day (PR #27).** He looked at slide 31 of the Duet deck and said there were so many font sizes, it looked misspaced and really off. Measured: 32 text sizes in one deck, the smallest under 9px, because every slide grew or shrank its own type and small labels had their own scale. All seven decks now share two files instead of carrying copies: `assets/deck.css` (the look) and `assets/deck.js` (the engine). **A deck page holds only its prompts, drawings, icons and slides, so a fix to the engine is made once.** This replaces the older notes about pasting the engine into every deck. Four text sizes (heading 66, then 34, 26 and 20) that step down together on a crowded slide (`STEPS`, then `data-tight`), headings in one place, one margin, no boxes inside boxes, no tiny capital labels, one bar at the bottom. Tables have one row of column names. A closing line under a table or tiles sits plainly under it. Drawings: `figText()` turns the old tiny mono capitals into sentence case at display time, so write new labels normally; on the navy plate, lines are `#C8CDD3` and text on coral is ink. Slide words and prompts did not change. The front page and Prompt Shelf moved to the same idea: 16, 18, 22 and 28 plus headings.
