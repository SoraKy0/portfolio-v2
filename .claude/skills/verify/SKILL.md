---
name: verify
description: Check the portfolio drafts in a real, hidden Firefox using mouse and keyboard input
---

No build step. `firefox.mjs` starts a separate Firefox with its own throwaway profile; it needs only Node and Firefox. It deletes and recreates the profile folder you give it, so always pass a new folder in the scratchpad.

```js
// save in the scratchpad, run with: node check.mjs
import { firefox } from "<repo>/.claude/skills/verify/firefox.mjs";
import { pathToFileURL } from "node:url";
const b = await firefox("<scratchpad>/ff-day", { width: 1366, height: 768 }); // reduced: true for reduced motion
await b.go(pathToFileURL("<repo>/mockups/day.html").href);
await b.click("[data-id=turf]"); await b.wait(700);
console.log(await b.state(), await b.ev("window.__s"), b.errors); // project view, sounds played, console errors
await b.shot("<scratchpad>/day.png");
b.close(); process.exit(0);
```

**Worth driving:** open, `[data-next]`, `[data-shut]`, `b.key("Right")`, `b.key("Esc")`, `#lamp`, `#bell`, `#lantern`, `[data-mute]`, fast repeated clicks (`b.click(sel, 10, 30)`), `#turf` in the address, sizes 390x844 and 1366x650.

**Gotchas**
- Night takes about 2 seconds from click to open. The others take under 1.
- Enter and Space don't press buttons in hidden Firefox, even on a blank page. Check those in Chromium or by hand.
- Run one Firefox per page at the same time, each with its own profile folder, to stay under a minute.
- Look at the screenshots. Most problems so far were visual.
