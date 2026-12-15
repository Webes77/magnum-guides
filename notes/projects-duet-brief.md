# Brief: refresh the New Projects guide and add a Claude Duet guide

Written 15 Dec 2026 from James's coaching project. James signs off before anything merges.

## The source

`notes/projects-duet-source.html` is a finished, self-contained training page James presents from
in a client session. Treat it as content: the steps, the seven prompts, the tables, the pros and cons and
the sources list. Its CSS and layout are a stand-in. Build in this repo's own shell, theme, menu,
`.icorow` icons, tick boxes, copy buttons and illustration style, as on `brand-dna/` and `agent-workforce/`.

The facts in it were researched on 14 and 15 Dec 2026 against Anthropic's own pages (listed in its
Sources). Use them as A-grade. Do not add product facts beyond it without search-verifying them
under hard rule 10.

## What to build

### 1. Refresh `new-projects/` in place (hard rule 8: same URL)

The live page is dated 22 Nov and is now wrong in its framing. It says Pro and Max only, not Team
or Enterprise, Claude Code only, and "you do not need to do anything yet". As of December:

- Projects are in public beta on Pro, Max, Ultra, Team and Enterprise. Team turns on by default
  unless an Owner keeps it off. Enterprise is on when an Owner turns it on.
- They open from Projects in the sidebar of claude.ai (Chat), claude.ai/code, the desktop app and
  the mobile app. A classic project can still be made by switching off Project coordinator in the
  New project dialog.
- Going to Projects prompts you to upgrade a classic project (James's own observation, 15 Dec).
  Upgrading copies the instructions, files and memory into a new project, archives the original
  (Restore brings it back) and writes `UPGRADE-NOTES.md` in the Context tab. Only the creator can
  upgrade. It can't be started on the phone. Shared and archived projects can't be upgraded.
- Anthropic's docs call the files pane the Context tab. The live page says Library. Use Context.

Keep what still works on the live page (the finding-your-threads section, the usage section, the
set-one-up flow), and fold in the source's Part 1: what changed, the words you will see, and stages
1 to 8 (check, upgrade, check what came across, first batch, Overview and threads, house rules, Move
to project, usage). Put the "If you used projects in chat" upgrade path near the top, since that is
now what most members meet first. Remove "You do not need to do anything yet" and any line saying
Anthropic will move projects for the member. Do not mention the waiting list for anyone but Pro,
Max and Ultra. Add an update log row for 15 Dec.

### 2. New page `duet/`, "Claude Duet: The App That Messages You First"

From the source's Part 2: what it is, the Duet versus the Claude app table, the six feature cards,
stages 9 to 15 renumbered 1 to 7, and the Duet half of pros and cons. Tick boxes with a storage key
unique to the page. Copy buttons on all four Duet prompts, prompt text word for word.

Members are always on paid plans: no Free-plan card or line on either page. No "not yet confirmed"
or "check on screen" section on either page. Anything search cannot settle goes in
`notes/fact-register.md`, per hard rule 10.

### 3. Images

One illustration per page in the existing illustration style (`notes/image-style.md`), made on fal:
new pictures with `openai/gpt-image-2.6/flare/text-to-image`, or `google/nano-banana-2.1/edit` with two
or three existing `assets/illustrations/` pictures as style references if that matches better. Never
Higgsfield. New Projects: one message going in and several jobs coming out. Duet: a short morning
brief arriving on a phone. Curl the result into `assets/illustrations/`, since fal URLs expire. Share
card for `duet/` in the usual way.

### 4. Wiring

Add Duet to the Index menu under Guides and as a `.ref` line, the same way as earlier guides. Ask
James before moving anything else on the front page. Add the prompts to the shelf as a `Reference · Claude Duet`
section only if James says yes.

## Done

Both pages render at 1440, 820 and 390 with no sideways scroll. `tools/check-contrast.js` passes on
both. The style checker shows no new findings. Every tick box counts and survives a reload, and every
Copy button copies its prompt byte-identical to the source. Register rows added. CLAUDE.md
"Where we are" updated. Work on a branch, open a pull request, do not merge.
