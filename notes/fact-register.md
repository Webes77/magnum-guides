# Fact register

Every claim in the members area that can go stale, where it lives, and when
it was last checked. The fact-check routine works this list. Nothing else.

"Check everything" produces noise. A claim earns a row here when both are
true: it asserts something about a third-party product, plan or policy, and
a client acting on it while it is wrong would be misled or embarrassed.
Teaching, opinion and method are not on this list. They can date too, but
whether a technique still earns its place is James's judgement, not a fact
this routine checks.

Grades follow `notes/prompt-review-standards.md`. A is the vendor's own
page, B an independent practitioner, C journalism, D marketing and forums.
Hard rule 10: a claim confirmed only at C or D says so on the page.

The date in Last checked is the last time a human or a routine put eyes on
a source, not the date the slide was written.

---

## Claude interface, Make Claude Yours

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 1 | Settings opens from your initials, bottom left | `make-claude-yours` Open Settings | 2026-09-04 | A |
| 2 | Help improve Claude sits under Privacy and can be switched off | same, Your chats stay yours | 2026-09-13 | A |
| 3 | Training on keeps consumer chats up to five years; off keeps 30 days | same | 2026-11-01 | A |
| 4 | Location metadata sits on the same page and can be switched off | same | 2026-09-04 | A |
| 5 | Memory lives under Capabilities; Generate memory from chat history and Search and reference chats are both on by default | same, Let it remember | 2026-12-01 | A |
| 6 | View and manage memory lets you read, edit and delete lines | same | 2026-12-01 | A |
| 7 | The incognito chat is the ghost icon, top right | same, The private chat | 2026-09-04 | A |
| 8 | An incognito chat is kept 30 days, longer under an Enterprise custom retention setting | same | 2026-12-01 | A |
| 9 | An incognito chat appears in the organisation data export a Team or Enterprise Primary Owner can run | same | 2026-09-13 | A |
| 10 | A deleted chat leaves history at once and clears storage within 30 days | same, Chat history and deleting | 2026-09-04 | A |
| 11 | Record a skill exists in the Claude desktop app (the slide no longer names a button, menu or plan, and gives a fallback when the option is missing) | same, The other way to build one | 2026-12-01 | C. Standing exception closed 1 Nov 2026: slide rewritten so nothing needs confirming in the live product. Check normally; do not ask James |

Row 11 is the standing exception. It was checked against Claude's own
announcement post on X of 21 July 2026 and three third-party writeups, and
nobody has seen the menu in the live product from this repo. James is the
only person who can close it.

## Claude and Cowork product facts

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 12 | Cowork runs on the web and the phone app, Max plans first | decks, several | 2026-09-04 | C |
| 13 | Scheduled tasks run in the cloud with no device awake | `runs-without-you` | 2026-09-04 | C |
| 14 | Chat and Cowork share memory, on by default since 25 Aug | decks, several | 2026-09-04 | C |
| 15 | Retired 1 Nov 2026. `manus-bridge` no longer claims the tools show only in task sessions; it says start a task, which works either way. Standing exception closed. Do not ask James | `manus-bridge` section 05 lead | 2026-11-01 | n/a |

Rows 12 to 14 are third-party only: TechCrunch, Engadget, The Register and
9to5Mac. `claude.com`, `anthropic.com` and `support.claude.com` are blocked
from direct fetch in the sandbox, but WebSearch returns their pages, so a
routine can often lift these to grade A. Row 15 is James's own Mac on 3 and
11 Sep and nothing third-party either way.

## Other vendors, the bots deck

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 16 | What ChatGPT agents and workspace agents are, and who they are for | `bots` In ChatGPT | 2026-12-01 | A for Work and Dots launch pages (openai.com); C for plan detail |
| 17 | What Grok Bot is, and who it is for | `bots` Grok Bot | 2026-12-01 | C, out of beta as Grok Bot 1.0 in Nov 2026 (x.ai news headline, WebProNews, cryptobriefing); slide corrected 1 Dec |
| 18 | What OpenClaw is, and who it is for | `bots` OpenClaw | 2026-12-01 | C |

CLAUDE.md already flags these three: dated facts, re-check before any room
sees them after October 2026.

## Cross-tool and third-party tools

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 19 | On ChatGPT it is Data Controls, on Claude it is Privacy | `fine-tune` | 2026-09-13 | A |
| 20 | Wispr Flow, what it does, no price quoted | `ai-foundations`, `make-claude-yours` | 2026-09-07 | C |
| 21 | Manus task modes lite, standard and max | `manus-bridge` How it operates | never | observed only |
| 22 | Manus hosting and billing, who owns what | `manus-website-manual` | never | observed only |

## AI privacy reference page

Added 14 Sep with the page. This page is the reason the register exists: it
is a page of nothing but third-party policy, it carries a "Settings last
checked" line in its footer, and James refers clients to it. Every row here
is re-checked on the routine's quarterly pass, and the footer date is
updated in the same commit.

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 23 | Claude consumer, training on, keeps chats up to 5 years; off keeps 30 days | `privacy` section 02 | 2026-11-01 | A |
| 24 | Claude incognito chats are kept 30 days, or longer under an org retention policy | `privacy` sections 02 and 03 | 2026-12-01 | A |
| 25 | Claude incognito chats are in the org data export Owners can run, and the Enterprise Compliance API | `privacy` section 03 | 2026-12-01 | A |
| 26 | Claude Enterprise can set custom retention, floor 30 days; indefinite if none is set | `privacy` section 02 | 2026-09-14 | A |
| 27 | A deleted chat goes from the back end within 30 days, both tools | `privacy` section 02 | 2026-09-14 | A |
| 28 | Claude memory paths: Settings, Memory, Generate memory from chats, and Topics | `privacy` section 04 | 2026-12-01 | A, support.claude.com article 11817273 via search: Settings, Memory, Generate memory from chats |
| 29 | ChatGPT training toggle is Settings, Data Controls, Improve the model for everyone | `privacy` section 04 | 2026-11-01 | A |
| 30 | ChatGPT Temporary Chat: not in history, no memories, not trained on, kept 30 days | `privacy` sections 02 and 04 | 2026-11-01 | A |
| 31 | ChatGPT memory paths: Settings, Personalization, Memory and Manage memory | `privacy` section 04 | 2026-09-14 | A |
| 32 | Business and enterprise data is not used for training by default, both vendors | `privacy` sections 02 and 03 | 2026-09-14 | A |
| 33 | ChatGPT Enterprise and Edu compliance tools cover conversations, files and memories | `privacy` section 03 | 2026-09-14 | A |

Row 28 is the standing exception on this page, the same shape as rows 11 and
15. The two Claude memory menu paths are third-party reporting, said so on
the page, and nobody has seen those menus in the live product from here.

## Team seats reference page

Prices are the whole point of this page and both vendors state they can
change without notice, so this section is the one most likely to move. No
price is computed anywhere on the page: every figure is hand-written HTML.
A price change has to be made in the Cost accordion's table, in the worked
examples beneath it, in the short version at the top, and in the footer date,
or the page contradicts itself. The recommendation tool does no arithmetic
and carries no prices, so it never needs touching for a price change.

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 34 | Claude Team standard seat: USD $20 per seat per month billed annually, $25 monthly | `team-seats` the short version, and the Cost accordion | 2026-12-01 | A for Claude (claude.com/get-claude-team-plan via search); C for ChatGPT |
| 35 | ChatGPT Business standard seat: USD $20 per seat per month billed annually, $25 monthly | same | 2026-11-01 | C, aggregator pages quoting the vendors; vendor pages blocked |
| 36 | Premium seat: USD $100 annual, $125 monthly, both vendors | `team-seats` Cost accordion | 2026-12-01 | A for Claude; C for ChatGPT |
| 37 | Minimum 2 seats on both platforms | `team-seats` the short version, and the Cost accordion | 2026-12-01 | C, Claude minimum still disputed between sources (2 vs 5) |
| 38 | Premium gives roughly 5x standard usage headroom | `team-seats` Cost accordion | 2026-12-01 | A |
| 39 | Adding a seat mid-term charges immediately for the rest of the term; removing one frees the seat but does not drop the bill until renewal, both vendors | `team-seats` Cost accordion | 2026-09-14 | A |
| 40 | Claude Team setup path: Organization settings, Members, Add member; business email required to create the org; invite valid about 21 days | `team-seats` Setup accordion | 2026-09-14 | A |
| 41 | ChatGPT Business setup path: Workspace settings, Members, Invite member, with CSV upload; business email required; account created on join if none exists | `team-seats` Setup accordion | 2026-09-14 | A |
| 42 | A pending, unaccepted invite still consumes a paid seat on both platforms | `team-seats` Setup accordion | 2026-09-14 | A |
| 43 | Claude Team gives the Owner weekly and monthly active user counts and per-person usage; ChatGPT Business gives a Workspace analytics table | `team-seats` What you gain accordion | 2026-09-14 | A |
| 44 | Business tiers do not train on your data by default on both platforms; personal tiers train by default unless each person opts out | `team-seats` the short version and What you gain | 2026-09-14 | A |
| 45 | Moving a personal Claude account onto a team seat is one-way and cannot be reversed; merging closes the personal account on both platforms | `team-seats` What's the catch and Memory and leavers | 2026-09-14 | A |
| 46 | Claude Team drops artifact publishing, public share links and custom skills, which need manual export | `team-seats` What's the catch accordion | 2026-09-14 | A |
| 47 | On Claude the only route to a staff member's chat content is a deliberate export by the Primary Owner, not the admin screen | `team-seats` What's the catch accordion | 2026-09-14 | A |
| 48 | Revoking a seat ends access immediately; re-adding the same email restores the account on both platforms. ChatGPT reassigns projects and GPTs to a workspace owner but not personal conversations | `team-seats` Memory and leavers accordion | 2026-09-14 | A |

Rows 34 to 48 came in with the page on 14 September 2026 and were verified by
James against `claude.com/pricing` and `openai.com/business/pricing` before he
handed the content over, not re-verified from a session. Treat the first
routine run over this section as a first check, not a re-check.

## Cowork reference page

Eleven rows, added 15 September 2026 when `cowork/` was built. Nearly every
line of a setup guide is a third-party interface claim, so the page is the
densest thing on this register after team seats.

These shipped 15 Sep. Six were briefly flagged on the page for James to
confirm in the live product, which was the wrong call and is why hard rule 10
was softened the same day: four of the six were already A-grade from
Anthropic's own current documentation and were written loosely enough to
survive being slightly wrong. The one genuine gap, whether Cowork reaches
into a folder and moves files rather than only reading them, James settled
from memory: it moved the files itself when his desktop was cleared on
9 Sep. Row 55 is the only one still below A, and the page says so in its own
text rather than holding the page.

One documentation hazard is worth carrying forward for whoever re-checks
this. The support site currently serves both a current and a stale version
of article 13345190: the stale one describes Cowork as desktop-only with all
execution on your own machine, which was true earlier in 2026 and is not
true now. If a re-check appears to contradict this page wholesale, establish
which version of that article you are reading before changing anything.

| # | Claim | Where it lives | Last checked | Grade |
|---|---|---|---|---|
| 49 | Cowork is included on Pro, Max, Team and Enterprise, and is not on Free | `cowork` section 01 | 2026-09-15 | A |
| 50 | Memory is one store shared by chat and Cowork since 25 August 2026, readable and deletable under Settings, Memory, listed by topic | `cowork` section 02 | 2026-09-15 | A |
| 51 | A Cowork task does not read the content of your previous chat threads | `cowork` section 02, and prompt P4 in Make Claude Yours and on the shelf | 2026-09-15 | A |
| 52 | Cowork runs on desktop for Mac and Windows, on web and on the phone app; web and mobile have been in beta since 7 July 2026, Max plans first | `cowork` section 03 | 2026-12-01 | A |
| 53 | The work itself runs on Anthropic's servers rather than the user's machine, so a task survives closing the app | `cowork` section 03 | 2026-12-01 | A |
| 54 | The message box carries a control switching between Chat and Cowork. Superseded 16 Sep 2026: Anthropic is merging Cowork into Claude and the control disappears per account as the rollout lands. Both pages now read "if it still offers the two", which survives either state | `cowork` setup step 01 and short version, Make Claude Yours P4 slide | 2026-12-01 | A |
| 61 | Cowork is being folded into Claude: three modes become two, Chat and Code, and Claude routes a request itself rather than asking which mode you are in. Announced 16 Sep 2026, rolling out over several weeks, Pro and Max first, then Team and Free | `cowork` the dated notice under the short version | 2026-12-01 | A, claude.com blog: Enterprise generally available 23 Oct, Team 12 Nov 2026; Free still to come |
| 62 | Claude Docs and Claude Slides launched alongside the merge, and Claude Design now works inside a conversation | not taught anywhere yet, recorded so the routine can flag when it is worth teaching | 2026-11-01 | B, third-party |
| 66 | Claude Design folds into the merged interface alongside Chat and Cowork, and Enterprise accounts are given thirty days' notice before it reaches them | `cowork` the dated notice under the short version | 2026-09-20 | B, James's own Sunday Brief run, which corroborated the merge against VentureBeat, TechRepublic and TheNextWeb |
| 67 | Buffer has an official Claude connector that can create drafts in LinkedIn, Instagram, Facebook and Google Business Profile channels, on every Buffer plan | `social` Connect Buffer; prompts P7 and P8 | 2026-12-01 | A via snippet (buffer.com/mcp): every plan including Free |
| 68 | A Claude scheduled task can use the Buffer connector unattended | `social` Let it run itself, P8 | 2026-09-24 | Unconfirmed. The slide makes the owner run it once while watching before it goes on the timer |
| 69 | Monthly costs: Claude Pro about A$31 + GST, Buffer about A$37 + GST for four channels (US$6 a channel), Canva Pro about A$18 + GST, about A$86 + GST in total. Corrected 5 Oct from A$30, which was the three-channel price | `social` The stack | 2026-09-24 | C, converted from search snippets |
| 70 | Instagram limits hashtags per post | `social` What gives AI away | 2026-09-24 | B, Social Media Today via snippet |
| 71 | Queensland Liquor Act bars advertising drink prices, discounts or happy hours outside the venue, and a social post counts | `social` industry rules, P5 | 2026-09-24 | A via snippet, see notes/social-research/07 |
| 72 | ABAC: nobody who is or looks under 25 in alcohol marketing; alcohol content only where under-18s can be kept out | `social` industry rules | 2026-09-24 | Under-25 from training knowledge, unverified; 18+ rule A via snippet |
| 73 | QBCC: licence number and licensed name in all advertising, and a company Facebook page counts as advertising | `social` industry rules | 2026-09-24 | A via snippet |
| 74 | Google bans offering incentives for reviews, even to genuine customers | `social` Before anything goes out | 2026-09-24 | A, Google contribution policy, reported by the ChatGPT deep research run |
| 75 | Claude Code sets effort with the `/effort` command; other Claude apps may show it differently or not at all | `effort` About this guide | 2026-09-28 | A, Anthropic Effort docs and Claude Academy tutorial, via search snippets |
| 76 | Claude Code has five effort levels, low, medium, high, xhigh, max; the page teaches four and notes xhigh | `effort` The levels | 2026-12-01 | A |
| 77 | One task took 1 minute on low and 28 minutes on max; a detailed brief made every level behave much the same | `effort` sections 03 and 05 | 2026-09-28 | B, Thariq Shihipar (Anthropic Claude Code team), Spending your effort, 25 Sep 2026 |
| 78 | Medium is the default on Opus 5.5; Fable 5.1 defaults to high in Claude Code | `effort` The levels ("Medium is the right default") | 2026-12-01 | A, docs say Opus 5.5 and Haiku 5.5 default to medium |
| 79 | A Claude Code cloud routine runs on Anthropic's servers with the computer off, is created with /schedule, and reaches only connectors added on claude.ai, not files on the computer | `agent-workforce` Stage 1 table and catch box, prompts 2.3, 4.4 | 2026-09-28 | A, code.claude.com/docs/en/routines via search |
| 80 | A local scheduled task in the Claude desktop app runs only while the computer is awake and the app is open, and skips a missed run | `agent-workforce` Stage 1 table, note under 2.3 | 2026-09-28 | A, code.claude.com/docs/en/desktop-scheduled-tasks via search |
| 81 | Claude Code asks before it connects, saves or schedules anything | `agent-workforce` Code in sixty seconds | 2026-09-28 | Observed, from the 28 Sep live session deck; depends on the permission mode a member runs in |
| 82 | Each Claude Code cloud routine carries its own set of connectors, which can be more than the job needs, and they can be removed per routine | `agent-workforce` note under prompt 5.5 | 2026-10-04 | Observed, James's own routines on 3 Oct: a newly created routine had every account connector attached |
| 83 | Projects are found in Claude's sidebar and work best on a paid plan; whether the free plan includes Projects is unconfirmed | `social` What's a Claude project? | 2026-10-05 | C, observed and third-party; worded loosely |
| 84 | Google Business Profile, then a Facebook Page, then an Instagram business account linked to that Page, is the setup order for a business starting from nothing | `social` Set up from zero | 2026-10-05 | B, research files 03 and 05; Instagram-to-Page link required for Buffer scheduling |
| 55 | Cowork creates no folder and has no default location; the user grants an existing folder, and Desktop is grantable. The access button's exact wording is community-sourced, so the page names no button and says on the page that the wording may differ | `cowork` setup step 02 | 2026-09-15 | C, and flagged in the page's own text |
| 56 | A session started in the desktop app reaches the granted local folder although the work runs on Anthropic's servers | `cowork` setup step 02 | 2026-09-15 | B, confirmed by James from his 9 Sep desktop clear |
| 57 | Cowork can move and rename files in a granted folder, not only read and write them | `cowork` section 02 table, and the clear-the-desktop prompt depends on it | 2026-09-15 | B, James watched it move the files on 9 Sep and confirmed it on 15 Sep |
| 58 | Skill creation is switched on at Settings, Capabilities, Skills, after which a skill can be written through conversation | `cowork` setup step 05 | 2026-12-01 | A, article 12512180: Customize, Skills; code execution under Settings, Capabilities on individual plans |
| 59 | A recurring task is set with /schedule inside a task or from Scheduled in the left sidebar, and runs with the computer off | `cowork` setup step 06 | 2026-10-01 | A |
| 60 | Connectors are authorised once at Settings, Connectors, and are then available in both chat and Cowork rather than needing a separate Cowork attachment | `cowork` setup step 04 | 2026-09-15 | A |
| 63 | Projects in claude.ai chat still work as taught: a container with an instructions box and reference files, one project per job. Anthropic's own docs say the earlier Projects experience keeps working until the redesigned one reaches it | `make-claude-yours` Prompts 2 and 3 and the project slides, `fine-tune` Part 02, the shelf cards that name a project | 2026-09-20 | A, Anthropic's own docs |
| 64 | Claude Code Projects was redesigned on 17 Sep 2026 into one coordinator conversation running parallel cloud session threads. Public beta, Pro and Max only, not Team or Enterprise, and the rollout starts with accounts that have used cloud sessions and have no existing projects in chat or Cowork. Reported to reach the rest of Claude afterwards | not taught anywhere, and deliberately so: it is the developer Projects, not the one clients use. Recorded because the chat redesign that follows it is what makes row 63 and the labels in row 65 go stale | 2026-11-01 | A for the docs, B for the reporting that it reaches the rest of Claude later **Superseded 22 Nov 2026:** the waitlist gate is gone; a "Get started" button means the user first upgrades or archives their claude.ai projects, and Anthropic is moving some Pro, Max and Ultra users' projects across (instructions, files, history and scheduled tasks kept, email first if used in 30 days). Now taught at `new-projects/`, rows 175 to 181. |
| 65 | The project instructions box is edited through a panel on the project page, labelled Set project instructions, or Edit when something is already there | `fine-tune` steps 2A and 2A-i, `make-claude-yours` Prompt 2's after-steps | 2026-11-01 | A today, and the first thing to go when the Projects redesign reaches chat. Trigger to act: James opening a project and finding a conversation rather than an instructions panel |

## Not on this list, deliberately

The techniques, the prompts themselves, the exercises, anything about how to
think. None of it is a claim about a vendor's product. Whether a technique
has dated is James's call, not this routine's. Magnum pricing
lives in the service menu skill and is James's alone, never a routine's.
| 85 | OpenAI Dots: an always-on agent in ChatGPT with its own cloud computer, launched 29 Sep 2026 on Pro and Business Premium plans, not in every country | `bots` In ChatGPT | 2026-12-01 | A, openai.com/index/introducing-dots via search: Pro and Business Premium, eligible markets |
| 86 | Grok Bot began routing some tasks to other makers' models, Claude among them, announced by Musk 7 Oct 2026; no detail on when or how | `bots` Grok Bot | 2026-10-11 | C, third-party only (TheNextWeb, aiweekly); secondhand reporting of a post on X |
| 87 | Claude has a sidebar in Google Docs, Sheets and Slides, in beta on paid plans, asking approval before edits unless told otherwise | `ai-tools` Claude card and one-line list (from 11 Oct); not taught as a how-to | 2026-10-11 | C, third-party only (several newsletters, 6 to 9 Oct 2026) |
| 88 | ChatGPT's newest model, GPT-6, rolled out to free users on 8 Oct 2026 (as GPT-6 Luna), with interactive answers | `ai-tools` ChatGPT card and the picker's free writing pick; recorded for the bots deck too | 2026-10-11 | C, third-party only |
| 89 | Anthropic updated its consumer terms in early Oct 2026 and may keep chats up to 5 years with the training setting on | `privacy` retention table | 2026-10-11 | C, one newsletter's line only; the page already says up to 5 years with the setting on, so the routine should confirm nothing has moved |

## AI tools guide, `ai-tools/`

One row per job rather than per tool, so the monthly check stays bounded.
Every price on the page is hand-written in two places: the card in
`ai-tools/index.html` and the matching string in `ai-tools/picker.js`.
Change both, then run `node tools/check-ai-tools.js`, then update the date
in the page's verified line, its footer and this table. Research behind
every row is in `notes/tools-research/`, 01 to 04, with sources and grades.

| # | Claim | Where | Last checked | Grade |
|---|---|---|---|---|
| 90 | Main AI: Claude Pro A$34 incl GST; ChatGPT Plus US$20 (about A$30 to A$35), Go about A$13, Free on GPT-6 with ads; Google AI Plus A$7.99, AI Pro about A$33; Gemini in Workspace Business Standard and up, thin on Starter; Copilot Chat free with Microsoft 365, Copilot Business AU$31.40 ex GST yearly | `ai-tools` Your main AI, picker writing pick | 2026-10-11 | A via search snippet for Google, Microsoft and OpenAI's help centre; C for Claude's AUD price and ChatGPT's AUD range |
| 91 | Presentations: Claude Docs, Slides and Design on every plan including Free since 8 Oct, export PowerPoint and PDF; Gamma Plus US$9, Gamma 5 on 6 Oct; Canva Pro about A$20 to A$22 incl GST | `ai-tools` Presentations, picker | 2026-10-11 | A via snippet for Anthropic's post and Gamma's release; C for Canva's AUD price |
| 92 | Dictation: Wispr Flow free 2,000 words a week, Pro US$12 annual or US$15 monthly, Privacy Mode off by default; Fireflies Talk free and uncapped on every Fireflies plan since 29 Sep, Mac and Windows | `ai-tools` Talking instead of typing, picker | 2026-12-01 | A, wisprflow.ai/pricing via search: Free is "limited words per week" since Nov 2026, no number; Pro US$12 annual, US$15 monthly. Page corrected 1 Dec |
| 93 | Meeting notes: Gemini in Meet on Workspace Business Standard and up, not Starter; Zoom summaries on paid Zoom; Teams recap needs Teams Premium or Copilot; Fireflies Pro US$10 annual or US$18 monthly with an official Claude connector; Granola Business US$14, US class action filed 30 Jul 2026 | `ai-tools` Meeting notes, picker | 2026-10-11 | A for Microsoft Learn on Teams recap; C for the Workspace tier, Fireflies prices and the lawsuit (Computerworld). The Granola verdict is James's call and should be revisited when the case moves |
| 94 | Recording consent: Queensland lets a party record a call without the others' consent; other states stricter; follow the stricter rule across states | `ai-tools` meeting notes say block | 2026-10-11 | C, legal guidance blogs only, which disagree on how the other states group; the page says general guidance, not legal advice |
| 95 | Pictures: ChatGPT Images best at text in images; Nano Banana 2.1 on 6 Oct; Ideogram 4.5 on 30 Sep, Plus from US$15 annual, free images public by default; fal.ai pay per result; SynthID Detector public since 7 Oct | `ai-tools` Pictures, picker | 2026-10-11 | A via snippet for the launches and Ideogram's plans (two of its own pages disagree on credits); B for SynthID Detector |
| 96 | Video: Google AI Pro includes video, Omni in the Gemini app and Veo in Flow, clips about 8 to 10 seconds, AI Plus about ten good clips a month; Higgsfield from about US$15 to US$19, renewals not refunded, official Claude connector; Kling Standard US$8.80 a month, free plan watermarked and non-commercial, Kling 4.0 due October 2026; Sora closed in April | `ai-tools` Short videos, picker | 2026-10-11 | A via snippet for Google's video page and OpenAI's Sora notice; C for Flow credits, every Higgsfield price and Kling's price and credits, which conflict |
| 97 | Social: Buffer free for three channels, Essentials US$6 a channel monthly or US$5 annual, its Claude connector is custom and not in Claude's directory; Meta Business Suite free | `ai-tools` Social posts, picker | 2026-12-01 | A |
| 98 | Automation: Zapier free 100 tasks two-step only, Professional from US$19.99 annual; Make free 1,000 credits, Core about US$9 annual or US$12 monthly, a 15-minute check costs about 2,880 credits a month; n8n Cloud from about EUR 20 annual, no free hosted plan, actively exploited flaw in March 2026 | `ai-tools` Automation, picker | 2026-10-11 | A via snippet for all three pricing pages; Make's two price sets read as monthly against annual |
| 99 | Manus: free daily credits, Pro from US$20; some users' data deleted in Aug 2026 after the Meta deal unwound | `ai-tools` A whole job, picker | 2026-10-11 | A via snippet for Manus's help centre; C for the deletion |
| 100 | Cowork or Claude scheduled tasks: new ones run in the cloud from 6 Oct 2026 per the tools research, while CLAUDE.md has recorded cloud scheduled tasks since 4 Sep. Settle which is right | `ai-tools` automation say block (worded so either holds) | 2026-11-01 | C, conflict between two third-party readings |
| 101 | One-stop shops and models: Fal.ai pay per result (ten Nano Banana images about US$0.40, an 8-second Omni clip about US$0.80), Sandbox free goes without an account, Claude custom connector at mcp.fal.ai/mcp-relay; Krea Basic US$9, Pro US$35 for video; Magnific (Freepik renamed 28 Apr 2026) Premium US$20 or US$14.50 annual, carries GPT Image 2.5, yearly credit pool; Adobe Firefly Standard US$9.99, Pro US$19.99, only Adobe's own model sold as commercially safe; Midjourney V8.2, Basic US$10, Standard US$30, Pro needed above US$1M revenue; the two model lists and where each model is offered | `ai-tools` Pictures, Short videos, One-stop shops, picker | 2026-10-11 | A via snippet for Fal.ai, Krea, Magnific, Adobe and the leaderboards; C for Midjourney's plans and every hub's credit-to-output figure, which conflict. The "where" column dates fastest: shops add model versions weekly |
| 102 | Inbox: Gemini in Gmail on Workspace (thin on Business Starter); Copilot Chat in Outlook free with Microsoft 365 business plans; Claude connects Gmail and Outlook; Fyxer Starter US$30 or US$22.50 annual, drafts and never sends | `ai-tools` Your inbox, picker | 2026-10-14 | A via snippet for Google and Microsoft; C for Fyxer |
| 103 | Phone: ServiceM8 Phone Agent on Connect Plus A$49 a month (plan eligibility moving); Hey Jodie from about A$99 plus GST, no setup fee, 7-day trial, UK-registered; call recording laws differ by state | `ai-tools` The phone, picker | 2026-10-14 | A via snippet for ServiceM8; C for Hey Jodie, entry price unsettled between A$49 and A$99 |
| 104 | Documents: Gemini Notebook (renamed from NotebookLM 16 Jul 2026) free, more in Google AI Plus and Pro; Perplexity free, Pro US$20 | `ai-tools` Your own documents, picker | 2026-10-14 | B for the rename; C for limits and Perplexity |
| 105 | Website: Wix has a built-in Claude connector and a ChatGPT app; from about A$16 a month annual, free plan on a Wix address with ads | `ai-tools` Your website, picker | 2026-10-14 | A for the connector; AUD price unsettled (B/C) |
| 106 | Built in: Xero official Claude connector, read-only, every plan incl. Free (12 May 2026), JAX in Xero, AI may move to paid tiers from FY27; MYOB connector in beta; Shopify Sidekick free on every plan; Square AI free in Australia since 25 Mar 2026 | `ai-tools` Already in your software | 2026-10-14 | A via snippet for Xero and Square; C for Shopify |
| 107 | Plaud Note Pro about A$300 (A$309, Officeworks), 300 free transcript minutes, Claude and ChatGPT connector; CapCut free plan restricts business use, music library not cleared for business; Otter in a consent class action | `ai-tools` Meeting notes, Short videos | 2026-10-14 | A via snippet for Plaud; C for CapCut and Otter |
| 108 | Asked-about skips: DeepSeek stores data in China and is banned on federal government devices (Feb 2025); Superhuman, Squarespace, Framer, Lovable, Rosie, Goodcall, Smith.ai, Retell, Bland, Read.ai one-line reasons | `ai-tools` asked lines | 2026-10-14 | B for DeepSeek; C for the rest |
| 109 | Claude Code Projects is open to every Pro and Max user, no longer limited to accounts with no existing projects. One newsletter reports it, 13 Oct 2026 | not taught anywhere, recorded because it moves the trigger on rows 63 to 65: the chat Projects redesign follows it | 2026-10-18 | C, one newsletter, nothing from Anthropic seen **Superseded 22 Nov 2026** by Anthropic's own docs: rolling out in stages to Pro and Max, waitlist at claude.com/form/projects. Row 175. |
| 110 | Claude Dashboards (live dashboards from a CSV or a connected data tool) and Claude Motion (animated explainers, MP4 export, in beta) launched 8 Oct 2026. One writer says Dashboards are on Pro, Max, Team and Enterprise and Motion on Team and Enterprise only, and that both need the code execution and file creation setting switched on. Both use plan usage | not taught anywhere. Recorded so the routine can say when it is worth a card or a line in `ai-tools` | 2026-10-18 | C, plan split from one writer; the launch itself is in three newsletters |
| 111 | Claude effort: five levels in Claude Code (low, medium, high, xhigh, max). Default is high through the API and medium in Claude Code and Anthropic's apps. Max can score lower than xhigh on some tasks and cost over three times High per task on independent tests. Claude Haiku 5.5 launched 7 Oct, Sonnet 5.5 on 28 Sep, Opus 5.5 on 22 Sep | `effort` guide, which works with four levels and says xhigh sits between High and Max | 2026-12-01 | A for the levels and defaults |
| 112 | Chatbots deck vendor slides do not cover Meta's Muse personal agent (top of Apple's App Store, paid tiers about US$20 and US$100 a month, Muse Wonder Full on Muse Code plans) or Microsoft's Copilot Autopilot. Grok Bot has its own email address and live cards for Figma, Notion and Canva | `bots` what is out there | 2026-10-18 | C, newsletters 12 to 16 Oct. Recorded, not taught. Decide on a slide when one of them shows up in a client's hands |
| 113 | Claude Design takes attached files (markdown, logos, fonts, photos) into a new project and exports the result as a PDF | `brand-dna` stage 8 steps and run sheet After 1, with a visible "observed, third-party" line | 2026-10-20 | C, unite.ai, ivee.jobs and moda.app; Anthropic's admin guide (support article 14604406) confirms the product and plans but its export list was not visible in search |
| 114 | AI tools take standing instructions in several places a session can name generically: project instructions and files, folder instructions, global or personal instructions, skills, scheduled tasks, custom GPTs, brand kits | `brand-dna` prompt 7.1 step 1, written without a menu path | 2026-10-20 | C, Cowork setup guides (sandlabs, go9x, The Signal) and Anthropic's Cowork onboarding tutorial. The prompt names no button, so it survives a menu move |
| 115 | Custom skills upload to Claude as a zip from settings, need code execution and file creation switched on, and belong to one person's account, not the organisation | `brand-dna` prompt 7.2, its note, run sheet After 1, walkthrough deck | 2026-12-01 | A |
| 116 | Claude Design builds an organisation's design system from uploaded logos, colour files, type specimens, decks or documents, and new projects use it once published | `brand-dna` stage 8 steps, prompt 8.1, run sheet After 2 | 2026-10-21 | A, Anthropic help centre article 14604397 (set up your design system). Plan access to Claude Design itself is C, sources disagree |
| 117 | Canva's Brand Voice guidelines have a 500-character limit, on Pro, Teams, Education and Nonprofits, edited by owners, admins or brand designers | why prompt 3.1 writes a short version of no more than 500 characters, used in prompt 7.1 for small brand voice boxes | 2026-10-21 | A, Canva help (canva.com/en_au/help/brand-voice). An older Canva newsroom post said 500 words; the help page is newer and wins |
| 118 | Meta labels AI-made images on Facebook and Instagram and asks users to disclose photorealistic AI video; Australian Consumer Law on misleading conduct covers AI in ads | `brand-dna` prompt 5.2 part 4 and template image-style.md section 4 | 2026-10-21 | C, Mumbrella and other press on Meta's labelling; Billo on the Treasury review. Nothing seen from the ACCC on AI images specifically |
| 119 | Anthropic has a personal agent app, Claude Duet, on Opus 5.5: morning briefs, works while you are away, asks before it sends, pays or signs; US waitlist, Pro and Max, research preview. Recorded without being taught anywhere | nowhere yet, watch for clients asking about it and for its reach to Australia | 2026-11-01 | C, four newsletters (Superhuman, Ben's Bites, Evolving AI, The Rundown); a linked claude.com page is named but not read |
| 120 | Claude and ChatGPT can connect to Gmail or Outlook and read sent mail, usually on paid plans; free-plan access is disputed | Field Note 11 (`newsletter/field-note-11-voice.html`) step 1, written as "usually a paid plan feature" with a paste-in fallback | 2026-10-28 | C, third-party guides only (context-link.ai, dragapp.com, usecarly.com); they agree on paid plans and disagree on Claude Free |
| 121 | Claude reviews each chat after every reply with a self-assessment check that flags possible misuse for prioritising human review, active since June; flagged chats can be seen by Anthropic staff | `privacy/` section on who can see what you type (not yet stated there) | 2026-11-01 | C, The Rundown and Evolving AI, 30 Oct 2026, both citing Anthropic's safeguards post. Recorded, not taught. Check the privacy page wording against Anthropic's own pages. |
| 122 | Google's privacy policy changed on 16 Oct 2026: Gmail, Drive and Photos content can inform personalised ads only if the user connects those apps to Google's Personal Intelligence feature in Gemini and AI Mode; off by default, and disconnecting stops it | `privacy/` section 04, In Gemini step 3, with a visible third-party line | 2026-11-01 | C, The Hacker News, The Next Web, PPC Land, Yahoo Tech via search 1 Nov 2026; sources differ on the exact date. Taught since 1 Nov, worded as press-reported. |
| 123 | ChatGPT has iCloud Mail and iCloud Calendar plugins on free and paid plans, added through the plugins settings and signed in with an Apple app-specific password | nowhere yet | 2026-11-01 | C, Superhuman, Technology newsletter and Evolving AI, 28 Oct 2026. Recorded, not taught. |
| 124 | OpenAI's Dots agent can now be texted through iMessage or SMS; Anthropic's Claude Duet, a personal agent app on Opus 5.5, is by waitlist and needs a Pro or Max plan | `bots/` slide What is out there, In ChatGPT (Dots line is current; Duet is not on any slide) | 2026-11-01 | C, Superhuman 26 and 29 Oct, The Rundown 26 and 29 Oct 2026. Worth a Duet line at the next bots deck pass. |
| 125 | Gemini Apps on a personal account: Keep Activity on by default for adults, auto-delete 18 months by default (3, 36 months or never selectable); with it off, or in a Temporary Chat, chats held up to 72 hours and not used to train | `privacy/` section 02 Gemini table and section 04 In Gemini steps 1 and 2 | 2026-11-01 | A, Google Gemini Apps Privacy Hub (support.google.com/gemini/answer/13594961) and Manage your activity (13278892), read via search |
| 126 | A sample of personal Gemini chats is read by human reviewers, including service providers; reviewed chats are kept up to three years, separated from the account, and survive deleting activity | `privacy/` sections 01, 02 and 03 | 2026-11-01 | A, Gemini Apps Privacy Hub, read via search; Notebookcheck and BGR agree |
| 127 | Gemini in Google Workspace business accounts: content not used to train models outside Workspace without permission; human review of business data not stated either way | `privacy/` section 02 Gemini table, last row ("No, not by default"); the page makes no human-review claim for Workspace | 2026-11-01 | A for training (support.google.com/mail/answer/14615114); human review unsettled, deliberately not claimed |
| 128 | The Gemini activity setting lives at gemini.google.com, Settings & help, Activity, with Turn off and Turn off and delete activity | `privacy/` section 04, In Gemini step 1 (the page's only Gemini menu path) | 2026-11-01 | A, Google's own help page via search. Renamed from Gemini Apps Activity to Keep Activity in 2025 |
| 129 | Standing instructions: ChatGPT Custom instructions (Settings, Personalisation, free and paid); Gemini Instructions for Gemini (Settings); Copilot Custom instructions (Settings, Personalisation, work accounts with or without licence, preview) | `same-job/` job 1 | 2026-11-01 | A for ChatGPT and Copilot, C for Gemini's settings location. Research `notes/tools-research/08-same-job.md` |
| 130 | One place per job: ChatGPT Projects free and paid; Gemini Notebook (was NotebookLM, renamed 16 Jul 2026) free on the web; Copilot Notebooks rolling out, licensed users first | `same-job/` job 2 | 2026-11-01 | B; Copilot unlicensed date NOT CONFIRMED. Research `notes/tools-research/08-same-job.md` |
| 131 | Memory: ChatGPT memory in Settings, Personalisation, free plans recent chats only; Gemini past chats setting may be on by default; Copilot Memory in Settings, Personalisation, admin-searchable | `same-job/` job 3 | 2026-11-01 | A/B; Gemini Australian availability NOT CONFIRMED. Research `notes/tools-research/08-same-job.md` |
| 132 | Private chat: ChatGPT Temporary Chat not in history or memory; Gemini Temporary chat kept up to 72 hours; Copilot temporary chat findable by admins in Purview | `same-job/` job 4 | 2026-11-01 | A/B. Research `notes/tools-research/08-same-job.md` |
| 133 | Email, calendar, files: ChatGPT apps paid plans; Gemini connected apps on personal accounts, built in on Workspace business; Copilot built in with licence, free Copilot Chat in Outlook reads inbox and calendar | `same-job/` job 5 | 2026-11-01 | A for Copilot, C for ChatGPT's menu name. Research `notes/tools-research/08-same-job.md` |
| 134 | Research: ChatGPT Search and Deep research limited on free; Gemini Deep Research small free allowance; Copilot Researcher needs licence | `same-job/` job 6 | 2026-11-01 | C; free quotas NOT CONFIRMED. Research `notes/tools-research/08-same-job.md` |
| 135 | Skills: Gemini Skills via / replacing Gems, personal Gems convert from 17 Nov 2026; ChatGPT Skills on business plans; Copilot agents via Agent Builder | `same-job/` job 7 | 2026-11-01 | B/C; ChatGPT consumer plans NOT CONFIRMED. Research `notes/tools-research/08-same-job.md` |
| 136 | Schedule: ChatGPT scheduled tasks (plan limits differ); Gemini scheduled actions AI Pro and up plus business plans; Copilot scheduled prompts need a licence | `same-job/` job 8 | 2026-11-01 | A/B; ChatGPT plan limits NOT CONFIRMED. Research `notes/tools-research/08-same-job.md` |
| 137 | Whole job: ChatGPT Agent mode paid plans; Gemini Agent top plan, not every country; Copilot Cowork and Researcher need licence and admin | `same-job/` job 9 | 2026-12-01 | B/C; ChatGPT line corrected 1 Dec to ChatGPT Work (row 16) |
| 138 | Claude and ChatGPT both offer projects with their own instructions, and free plans get a few (Claude Free reportedly capped at five since Feb 2026; ChatGPT Projects free since Sep 2025) | `newsletter/field-note-12-projects.html` step 1, worded loosely with no menu path | 2026-11-04 | B/C, third-party only (gmelius, promptoptimizer.tools, datastudios for Claude; Engadget, tech.co for ChatGPT, see row 130). Anthropic pricing page not reachable from the sandbox |
| 139 | Anthropic renamed its consumer plans from 2 Nov 2026: Max 5x is now Max, Max 20x is now Ultra, same prices (USD $100 and $200 a month), and the 5-hour usage limit was removed for verified Ultra accounts | Not taught by name. Check `team-seats/`, `ai-tools/`, `same-job/` and the decks for any wording that still says Max 5x or Max 20x | 2026-12-01 | B, several outlets; announcement dated 30 Oct 2026, help centre snapshot 2 Nov. No page says Max 5x or 20x |
| 140 | OpenAI is merging ChatGPT's Chat and Work tabs, and plans one shared usage meter across Chat and Codex for Plus, Pro and Business in December | `same-job/` and `ai-tools/` if either names the tabs or limits | 2026-12-01 | C, Chat and Work merge still a limited test; shared meter December per OpenAI help centre as reported |
| 141 | Anthropic will mark text from newer Claude models with a watermark for EU compliance (Opus 4.6 and later, Sonnet 4.6 and later) | Recorded without being taught. Possible line for `privacy/` | 2026-11-08 | C, third-party only (Superhuman 2 Nov, citing a support.claude.com article on how Claude marks AI-generated content) |
| 142 | Grok Bot can make phone calls for paid users, US numbers only, and the user is the caller of record | Chatbots, Agents and Bots deck, Grok Bot slide (dated 9 Sep) | 2026-11-08 | C, third-party only (The Rundown 5 Nov, Superhuman 5 Nov). Musk also called the bot's running cost unsustainable; usage limits may change |
| 143 | Personal Finance in Claude: beta for US Pro, Max and Ultra only, read-only, accounts linked through Plaid, not used for training. Not available in Australia as far as any source says | Recorded without being taught. Matters if a member asks | 2026-11-08 | B, four newsletters agree (Evolving AI, Superhuman, Technology News, The Rundown). Anthropic's own page not reachable from the sandbox |
| 144 | ChatGPT Images 2.6 turns a picture into an animated GIF, about 50% faster, in ChatGPT, Codex and the API | Not taught yet. Candidate for the Social Media with AI deck | 2026-11-08 | B, five newsletters agree. Availability by plan and in Australia not confirmed |
| 145 | Inside a Claude project, the instructions and files are read on every message; memory may also carry things over, but the instructions and files are the parts the owner controls. Web search, or Research on some plans, can be switched on inside a project | Set Up a Project Properly deck (`projects/`), slides 5, 6, 10 and 14, written loosely with no menu paths | 2026-11-09 | B, consistent with rows 63 to 65 and Anthropic's Projects docs as read 20 Sep. Watch the chat Projects redesign (row 65): if a project opens as a conversation rather than an instructions panel, reword "Open the project's instructions, paste, and save" |
| 146 | Typing /setup in a new Claude chat starts a guided setup of settings and instructions, a built-in skill rolling out | Was Trick 1 of the Set Up a Project Properly deck; the slide came out on 10 Nov when the deck became six parts. Not taught anywhere now | 2026-11-10 | C, third-party only (Ruben Hassid, How to AI, 30 Sep 2026). Not found in Anthropic's docs from the sandbox. If the fact check cannot confirm it, soften the slide to "on some accounts" |
| 147 | Scheduled jobs are called scheduled tasks in Claude and ChatGPT and scheduled actions in Gemini | Set Up a Project Properly deck, part 5 (schedule) and its prompt | 2026-11-10 | B, matches `same-job/` (rows 129 to 137), plan availability written as "check your plan" |
| 148 | Where things live in Claude: Projects in the sidebar; instructions and Files inside a project; connectors in Settings › Connectors; skills under Customize › Skills (Settings on older accounts, code execution on); scheduled tasks on a Scheduled page | Set Up a Project Properly deck, a "Where in Claude" line on each of the six part slides | 2026-12-01 | A for skills (article 12512180); rest unchanged |
| 149 | Fireflies, Gmail or Outlook, Google Calendar, Google Drive or Dropbox, Canva and Zapier connect to Claude as connectors | Set Up a Project Properly deck, "Connectors worth plugging in" slide | 2026-11-10 | B, observed: all six appear as connectors on James's own Claude account, seen from a session on 10 Nov. Plan availability varies, so the slide names no plan |
| 150 | Where things live in ChatGPT: Projects in the sidebar; instructions and files inside a project; connectors in Settings under apps or plugins; scheduled tasks on a Scheduled page in the sidebar; skills on Business and Enterprise accounts for now | Set Up a Project Properly deck, the "Go and look · ChatGPT" line on each part slide | 2026-11-10 | B, from `notes/tools-research/08-same-job.md` and `same-job/` (rows 129 to 137), third-party; written loosely so a renamed menu still reads true |
| 151 | A scheduled job in Claude runs with the computer off and works only through the connectors switched on | Set Up a Project Properly deck, part 5 (schedule) | 2026-11-10 | B, matches rows recorded since 4 Sep (scheduled tasks run in the cloud) |
| 152 | Documents can be added to a Claude project straight from Google Drive | Set Up a Project Properly deck, Files slide | 2026-11-10 | B, third-party; written without a menu path or a sync claim |
| 153 | OpenAI retires Custom GPTs on 11 Dec 2026: they stop running and their pages go. The replacement is plugins (instructions become a skill, knowledge files its reference files). Migration is from the GPTs page; chats, the chosen model and custom actions do not carry over, and OpenAI says the dates can change | `brand-dna/` prompt 10.1 and `brand-dna/prep.html` both name a custom GPT as a place rules live; `same-job/` skills job; `ai-tools/` ChatGPT card | 2026-12-01 | A, help.openai.com article 20001519 still says 11 Dec 2026, dates subject to change |
| 154 | Claude Fable 5.2 replaced Fable 5.1 on 10 Nov 2026, on paid Claude plans, up to 30% faster. Advice reported from Anthropic: Opus 5.5 for daily work, Fable for the big job | `effort/` names Opus 5.5 and Fable 5.1 in its log and sources | 2026-11-15 | B, six newsletters. One newsletter only says Fable is included on Pro and standard Team seats until 16 Nov and runs on usage credits after: C |
| 155 | Claude can build spreadsheets with live formulas (Sheets, beta), whiteboards (beta) and data dashboards (Data, was Dashboards) on paid plans; connected apps such as Adobe and Atlassian open inside a chat; a marketplace lists 9,000+ connectors | Not taught yet. `same-job/`, `ai-tools/` and Make Claude Yours do not mention them. Shelf card `build-a-tracker` is written without naming any of it | 2026-11-15 | B, five newsletters plus Anthropic's page read by a reader agent; menu names are third-party |
| 156 | Claude Meetings (beta): Claude joins Google Meet calls as a visible participant, takes notes and builds documents; Team and Enterprise only, on by default on Team, stays out of calls with outside guests unless an admin allows it, keeps a transcript and no audio | Not taught. `ai-tools/` meeting notes job, `team-seats/` and `privacy/` do not mention it | 2026-11-15 | B, four newsletters plus Anthropic's page read by a reader agent |
| 157 | Businesses in ChatGPT (beta): a business can claim and verify a free profile, see mentions and clicks, and eligible US online businesses can build a business agent. Local shops and restaurants can only claim an existing US listing for now | Shelf recipe `ai-search-check`; not taught anywhere else | 2026-11-15 | B, five newsletters. Australian availability NOT CONFIRMED |
| 158 | Gemini 4 Hydrogen is Google's new everyday model and is free on every Gemini plan; Gemini 4 Carbon is on the top plan only | `ai-tools/` Gemini card and `same-job/` if either names a model | 2026-11-15 | B, four newsletters |
| 159 | ChatGPT retires Standard and Advanced Voice on 11 Dec 2026; GPT-Live becomes the only voice mode, except video and screen sharing | Recorded without being taught. Check any page that names Advanced Voice | 2026-11-15 | C, one newsletter |
| 160 | A Claude project on the web can now save its own knowledge files, and can do it on a schedule | Would change the Files step in Make Claude Yours and the Set Up a Project Properly deck (rows 145, 152). Not taught until confirmed | 2026-11-15 | C, one newsletter, which says the change went unnoticed |
| 161 | Grok Bot left beta as Grok Bot 1.0: bots join video meetings, Slack and Microsoft Teams, and a team can share one | Chatbots, Agents and Bots deck, Grok Bot slide (see row 142) | 2026-12-01 | B, three newsletters plus x.ai news headline; Bots deck now says out of beta |
| 162 | Anthropic's November 2026 advice on picking a model: Opus 5.5 at medium effort for everyday work, Sonnet 5.5 or Haiku 5.5 for simple repeat jobs, Fable 5.2 for the ambitious job; try a lower effort on the next model up before going above high. Separately, one newsletter: switching model mid-chat makes the new model reread the chat from scratch | `effort/` section 04, Which model, as well as which level | 2026-11-15 | C, two newsletters citing Anthropic's blog "Which Claude Model Should You Build With?"; search could not reach Anthropic's page. The handover habit is one newsletter writer's. The page carries a visible line saying so |
| 163 | Claude has industry plugins, among them Small Business (a set of skills including a Monday brief, invoice chasing, paying bills and payroll prep), Sales, Legal, Financial Services and Manufacturing; set up by asking Claude to customise the plugin for your company | Recorded without being taught. Candidate for `same-job/` job 7 (skills) and a client heads-up: anything that pays or runs payroll stays draft-only | 2026-11-22 | C, two newsletters; US-built, Legal and finance plugins are not Australian advice |
| 164 | Gemini Tasks runs jobs in the background, can phone businesses and prepare Google Pay purchases, connects to 60+ apps; free in six countries (US and India among them, Australia not named); Free and AI Plus schedule once a day, Pro and Ultra hourly plus email monitoring | `same-job/` job 8 (schedule) and job 9 (whole job) if either names Gemini's limits | 2026-11-22 | C, four newsletters |
| 165 | Gemini can use a Mac in the background (forms, files, slides) with preview, approve and pause; US and English only; Google AI Plus, Pro or Ultra | Recorded without being taught | 2026-11-22 | C, two newsletters |
| 166 | Claude Whiteboards: Claude builds a shareable whiteboard from a plan you talk through or paste, with Editor, Commenter and Viewer access; reported to guess owners and dates, so check them | Recorded without being taught. Possible line in Set Up a Project Properly | 2026-11-22 | C, two newsletters; row 155 already records whiteboards in beta |
| 167 | ChatGPT Wallet lets OpenAI's agents pay at a normal checkout with a stand-in card number and face or fingerprint approval; US ChatGPT Pro only, US card and billing address | Recorded without being taught. Not available in Australia as far as any source says | 2026-11-22 | C, four newsletters |
| 168 | Fable 5.2 API price is USD $8 input and $40 output per million tokens, 20% below Fable 5.1, and it has its own weekly usage meter that drains fast; one estimate puts a USD $200 Ultra plan at about $2,500 of Opus 5.5 use against $630 of Fable 5.2 | Supports `effort/` section 04 (Opus for everyday, Fable for the big job); no change made | 2026-11-22 | C, one newsletter |
| 169 | Microsoft Outlook was down for about 36 hours across 74 countries in mid November 2026; Microsoft blamed a network capacity upgrade | Recorded for client builds on Microsoft 365 email, not taught | 2026-11-22 | C, two newsletters |
| 170 | Anthropic's Small Business plugin (v1.35.2, 9 Nov 2026) has 44 skills, works on any paid Claude plan, costs nothing extra, and every skill waits for the owner's approval before anything is sent, posted or paid; PayPal invoice reminders send through PayPal once approved | `small-business/` sections 01, 02, Stage 5 | 2026-11-21 | A, Anthropic's published plugin files (anthropics/knowledge-work-plugins) |
| 171 | Install path Customize, Plugins, search small-business; the customise prompt asks what you do, who works with you and what is hardest, then shows a file card saved with Save plugin | `small-business/` Stages 1 and 2 | 2026-11-21 | B, Anthropic's Claude Academy tutorial read through search; menu names also third-party. Written loosely with a fallback line |
| 172 | The plugin connects Xero, MYOB, QuickBooks, Zoho Books, Gmail, Google Calendar, HubSpot, Zoho CRM, Stripe, Square, PayPal, Shopify, Airwallex, Google Drive, Notion and Zoom among 35 connectors; Microsoft 365 is not on its own list but is used when connected on the owner's account; a missing tool can be connected through Zapier | `small-business/` sections 02 and Stage 3, section 10 | 2026-11-21 | A, plugin .mcp.json and skill files; the Connectors tab wording is from the plugin README |
| 173 | `/monday-brief`, `invoice-chase` and `proposal-builder` behave as the page says: Monday brief merges cash, sales, pipeline, the week and one thing; invoice chase skips anyone paid in the last 14 days (PayPal 7) and drafts tone-matched reminders; proposal builder prices from past invoices or a rate card and outputs DOCX and PDF | `small-business/` Stages 4 to 6 | 2026-11-21 | A, plugin SKILL.md files |
| 174 | The plugin's payroll and tax skills are written for the US (Gusto, QuickBooks Payroll, 1099s), so the page tells Australian owners to leave them alone | `small-business/` section 09 | 2026-11-21 | A, plugin SKILL.md files |
| 175 | The new Projects is a public beta on Pro and Max (help centre also lists Ultra), rolling out in stages, not on Team or Enterprise. It lives at claude.ai/code, the desktop Code tab and the mobile app; Projects in the sidebar or under More; waitlist at claude.com/form/projects; Get started means upgrade or archive existing claude.ai projects first; chat and Cowork projects stay classic with no date given | `new-projects/` sections 02 and the notice, `projects/` slide 2, `make-claude-yours` map slide | 2026-11-22 | A, Anthropic's blog, Claude Code docs and help centre, as supplied by James and read 22 Nov. Not re-fetched from the sandbox |
| 176 | A project is one coordinator conversation that routes work to threads, each a separate cloud session starting with the project's files, instructions and memory; threads keep running with the laptop shut; quick questions answered in place; the coordinator works from recent messages, recent threads and project memory, not full history | `new-projects/` sections 01, 03, 04 and 05 | 2026-11-22 | A, same sources |
| 177 | Setup labels: New project dialog with Name (required), Goal, Context and Add; Create project; Setup recommendations and Update setup; gear icon › Project settings › Memory › Project instructions (16,000 characters) and Auto memory; Overview with Threads, Library, Pull requests and Scheduled tasks tabs; Library files up to 480 MB each; uploads are copies, re-add with Replace | `new-projects/` section 04, `projects/` slide 6 | 2026-11-22 | A, same sources. Beta interface: the first rows to go stale. The page names labels only where the docs name them and tells the reader to go by their screen |
| 178 | Thread statuses Working, Waiting on you, Ready for review, Landing, Idle, Resolved; auto-resolve after a week idle, reopen from the thread's menu; a recently opened, updated or pinned threads row; /btw and /fork; threads cannot move between projects | `new-projects/` section 05 (James's teaching copy) | 2026-11-22 | A, same sources, including the 13 Nov update |
| 179 | Threads get the connectors on the claude.ai account; the project conversation has none | `new-projects/` section 05, Good to know | 2026-11-22 | A, same sources |
| 180 | Usage: each thread is a full session; new projects default to Opus everywhere; Thread model, Thread effort, Coordinator model and Coordinator effort under Project settings › General; Usage under Project settings; 200 new threads a day; Pause, Archive and Delete at the bottom of General, Delete is permanent | `new-projects/` section 06 | 2026-11-22 | A, same sources |
| 181 | A new project belongs to one user and cannot be shared; no organisation controls in the beta | `new-projects/` section 03 table | 2026-11-22 | A, same sources |
| 182 | Claude "Install as app" (beta): an artifact can be installed as a desktop app on Mac and Windows; it can use connected services, send notifications, run in the background with permission and reach local files; updates when the artifact changes; usage counts toward plan limits; all plans including Free, Enterprise owners must enable it first | Recorded without being taught, from the Sunday Brief of 29 Nov 2026; the `clean-the-export` card names no menu or button and works without it | 2026-11-29 | C, newsletter-reported (three newsletters), Anthropic article claude.com/resources/articles/install-as-app not fetched |
| 183 | Microsoft Copilot is rebuilt around Chat, Code and Autopilot; Autopilot is an agent given a goal and deadline that works for weeks in Teams and Outlook, keeps working with the laptop shut and asks before big actions | Recorded without being taught; relevant to `same-job/` (a whole job by itself) | 2026-11-29 | C, newsletter-reported |
| 184 | Anthropic Skills over MCP in public beta, so a connected service can guide Claude through multi-step jobs; Canva's MCP connector open to everyone; Google Workspace MCP connectors for Gmail, Drive, Docs and more rolling out over two weeks | Recorded without being taught | 2026-11-29 | C, newsletter-reported |
| 185 | Wispr Flow Notetaker: no bot joins the call, uses your dictionary for names, meetings reach Claude or ChatGPT through a built-in connector, free on Mac and Windows | `ai-tools/` Wispr Flow tile does not yet mention it | 2026-11-29 | C, newsletter sponsor copy only |
| 186 | ChatGPT usage limits on GPT-6.2 are reached faster after OpenAI fixed a billing error that undercounted use (about 40% faster on Astra, 25% on Sol) | Recorded without being taught | 2026-11-29 | C, one newsletter |
| 187 | OpenAI GPT-6.2 Astra and GPT-6.2 Sol: Astra 20% cheaper than GPT-6 Astra per token, API $8 in / $40 out per million (Sol $2 / $10), on ChatGPT Plus, Pro, Business, Enterprise and Edu | Recorded without being taught; relevant to `ai-tools/` and `same-job/` | 2026-12-06 | C, newsletter-reported (The Batch) |
| 188 | ChatGPT dots, OpenAI's always-on agent, now on Plus, Pro, Business and Enterprise worldwide, with approval rules before sends and purchases and a weekday brief | `same-job/` (a whole job by itself) does not yet name dots | 2026-12-06 | C, newsletter-reported (three newsletters), help.openai.com article not fetched |
| 189 | Instagram and Facebook show unlabelled realistic AI images and video to fewer non-followers, repeat offenders get account restrictions; cartoons and clearly stylised work exempt; a "Captured with a camera" label for real media | `social/questionnaire.html` pictures hint, added 6 Dec 2026, names no menu or label wording | 2026-12-06 | C, newsletter-reported (four newsletters) |
| 190 | Claude app for Apple Watch: voice chats and approving tool actions from the wrist, every plan including Free | Recorded without being taught | 2026-12-06 | C, newsletter-reported (three newsletters), support.claude.com article 18637277 not fetched |
| 191 | Google lets users opt Search, Maps and Shopping history out of AI training while keeping the history saved | Recorded without being taught; candidate for `privacy/` | 2026-12-06 | C, one newsletter, blog.google not fetched |
| 192 | Lumin eSignature connector in Claude's Connectors Directory: create a document from a saved template, send for signature, track it | Recorded without being taught | 2026-12-06 | C, newsletter sponsor copy only |
| 193 | Cursor is renamed Grok Build under SpaceXSI | Recorded without being taught; no members-area page names Cursor (checked 6 Dec 2026) | 2026-12-06 | C, two newsletters |
| 194 | Claude's personal finance tool has finished rolling out to paid plans in the US only | Recorded without being taught; do not teach as available in Australia | 2026-12-06 | C, one newsletter |
| 195 | Unsettled: one newsletter lists an Anthropic "Ultra" plan at USD $200 (10x Pro) and says Pro reaches Fable 5.2 only through usage credits; another says the new Projects is rolling out to Team and Enterprise, while `new-projects/` says Pro and Max only | `ai-tools/`, `team-seats/`, `new-projects/`; nothing changed on those pages | 2026-12-06 | D, single third-party sources that conflict with Anthropic-sourced pages; fact check to settle |
| 196 | Claude Duet is out of research preview: paid Claude plans in 150+ countries including Australia (not EU, UK, Switzerland), separate app on phone, Mac and web, runs on its own cloud computer, acts on email and calendar with approval needed for payments and deletions, a free weekly Duet credit before plan limits (USD $500 as quoted) | Recorded without being taught; candidate for `agent-workforce/` and `same-job/`. Sources differ on whether Team is included | 2026-12-13 | C, five newsletters |
| 197 | Claude Explore: a public gallery of published artifacts at claude.ai/explore, with public profiles; not in EU or UK; one newsletter says profiles need the Ultra plan and a US location | Recorded without being taught | 2026-12-13 | C, three newsletters, plan detail unsettled |
| 198 | Anthropic's usage policy now bars using Claude to find new ways to break encryption, for everyone including vetted researchers | Recorded without being taught | 2026-12-13 | C, two newsletters |
| 199 | Google Nano Banana 3: layered image editing, transparent backgrounds, hex colours and saved brand styles, API price unchanged from 2.1 at USD $0.034 per image as quoted | Recorded without being taught; the Field Note picture step and `notes/image-style.md` still use nano-banana-2.1/edit, test before switching | 2026-12-13 | C, four newsletters |
| 200 | Microsoft 365 Copilot Premium shows a mode called Cowork beside Chat, a separate Microsoft feature from Claude's Cowork | Recorded without being taught; candidate line for `same-job/` so clients do not mix the two | 2026-12-13 | C, one newsletter tutorial |
| 201 | QuickBooks in Claude: read and write access to the general ledger, US only | Recorded without being taught; do not teach as available in Australia (most clients use Xero or MYOB) | 2026-12-13 | C, two newsletters |
| 202 | Mermaid Live (mermaid.live) draws a flowchart from pasted Mermaid code and downloads it as PNG or SVG, free, no account | Shelf card `whiteboard-flowchart` | 2026-12-13 | C, one newsletter tutorial |
