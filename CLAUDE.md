# portfolio-v2

Kshananth Jeyamohan's personal portfolio: an interactive Japanese shop where each project is an item you can pick up. It will replace v1 (`../My-Portfolio-Website`, live at kshanj.com).

**Starting a new session? Read `HANDOFF.md` first.** It has the current status, feedback so far, open questions and next steps. Update it before a session ends.

## Roles
- Kshananth directs: design, feel, bugs, what stays and goes.
- Claude builds, and explains the main pieces in plain language.

## Rules
- **Ask before every commit, push or other Git/GitHub change.** Say what is going in and where, then wait for a clear yes. Past approval does not carry over.
- **While planning, don't write code.** Start building only when Kshananth clearly says so. An unclear "yeah" is not a yes: ask.
- **v1 is read-only.** Never edit, commit or push in `../My-Portfolio-Website`.
- Keep the About Me wording as written. Kshananth edits it.
- Never invent facts, results, links or contact details. Ask, or leave a visible placeholder.
- No CV, phone number or personal email on the site.
- University projects: describe them, but do not publish code or link to university repos. Kaizen Today's repo is private, so do not link to it.
- This repo is public. Do not commit `HANDOFF.md`, student numbers, or anything private.

## What the site must do
1. Within seconds: name, what Kshananth does, projects, GitHub and LinkedIn.
2. Be something people want to share. Satisfying clicks, sounds and animation are a priority.
3. When looks and clarity conflict, clarity wins.

## Design rules
- Layered 2D only, no 3D. One consistent art style per page.
- Sounds play on clicks only, never on hover. The mute button remembers its setting.
- Works on phones and with a keyboard, and respects reduced motion.
- No empty project slots. Every project view is the same size.
- The slime is an original character (a shopkeeper with a headband), not Rimuru.
- Use the frontend-design skill for design work.

## Running it
The drafts are plain HTML with no build step: open `mockups/index.html` in a browser. To test them in real Firefox, see `.claude/skills/verify/SKILL.md`.
