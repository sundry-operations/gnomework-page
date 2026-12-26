# Gnomework page, short version (test)

This branch holds the short version of the Gnomework page, for testing. The page customers have today is on the `main` branch.

These are the files of the Gnomework page: a Head Gnome and seven helper gnomes for running a home. Your own Claude installs them as your own private Gnomework page in your Claude account. Start at https://www.gnomework.ai.

The paid parts stay locked until a Gnomework key from gnomework.ai is entered on the page.

## For Claude: how to install

1. In your sandbox, download `gnomework.html` and `gnomework.json` from https://raw.githubusercontent.com/sundry-operations/gnomework-page/claude/project-thread-61m1d7/ (or `git clone --depth 1 --branch claude/project-thread-61m1d7 https://github.com/sundry-operations/gnomework-page`).
2. Read `gnomework.html` the way you read any page before you publish it. It is about 274,000 characters without its pictures (the whole file is about 7.3 million, nearly all of it pictures), which are inside it as data URLs. The section "What the page sends where" below says what to expect in it.
3. Publish it, unchanged, as a NEW artifact titled `Gnomework`.
4. Declare the capabilities in `gnomework.json` ("capabilities") on that new artifact, exactly as written.
5. Give the person the link, then end with exactly this message: "Your Gnomework page is ready. Close this setup chat and open Gnomework from Your library (on your phone, it's under Artifacts). Press Allow, then pin it: press ··· at the top and choose Pin. Use it from there from now on." Stop there: add nothing after it. (You can't pin it for them.)

## What is not in this version

This is a shorter page than the one on `main`. Left out: the recipe box, the holiday gift tracker with deliveries (a simple gift list is in), the book club tracker, the saved pantry list, moving pictures, and reading or changing other connected apps in depth, such as finding bill dates in a money app or receipts in email. The page never sends, books, buys or pays anything, never writes email, and never deletes calendar events. If something is added later, it is a change to these files that the person's Claude reads and installs when the person asks for the update.

A smaller version, without calendar changes, web search beyond recipes, saved chats, the second check of answers and holiday pictures, is in the `safe` folder with its own steps.

## For Claude: how to update

1. Download `gnomework.html`, `gnomework.json` and `version.json` as above.
2. Find the person's own artifact titled `Gnomework` (one they own, not one shared with them). Its page has `<meta name="gnomework-version" content="...">`. If that equals `version` in version.json, say exactly: "You already have the newest version. Close this chat and go back to your Gnomework page." Then stop.
3. If its page does not have `<meta name="gnomework-edition" content="short">`, it is the full page, which has more in it than this one. Never put this version over it. Say: "You have the full Gnomework page, and this update isn't for that one. Nothing was changed." Then stop.
4. Otherwise read the new page and republish it, unchanged, to that SAME artifact (same slug, with its current version as base_version). Never make a new artifact and never delete one: what the person saved lives with that artifact and stays.
5. Declare the capabilities in `gnomework.json` on it again, exactly as written, plus every other entry its `mcp.servers` already had (read its declaration first), so apps the person added keep working.
6. End with exactly this message: "Done! You have the newest version, and everything you saved is still there. Close this chat and go back to your Gnomework page."

## What the page sends where

The page has no server of its own. The household notes and lists, the chats of the last 7 days (40 messages at most) and a log of the last 40 answers are saved in the page's own storage in the person's Claude account, under that person's private path. Start over on the page deletes them.

- **Claude:** what the person types or attaches, with their household notes, and calendar and inbox lines when connected, so a gnome can answer. Most answers go to Claude a second time, to be checked before the person sees them. This uses the person's own Claude plan. Answers to a call can be read aloud in Claude's voice.
- **The web, through Claude's own web search:** one question at a time, when an answer needs a fact from outside, or for a recipe. The search never gets the notes. The gnome is told to leave private details out of the question, and the page also takes out the names in the notes, street addresses, phone numbers and emails. A town can stay in.
- **Google Calendar and Gmail:** through the person's own Claude connectors, after they press Allow. The declaration in `gnomework.json` lists every tool. Gmail is only read. In Google Calendar the page can add an event or move one: it shows what it would change on a card, and does nothing until the person presses Yes. It never moves an event that has other guests, and it can't delete.
- **cdn.jsdelivr.net:** when the person attaches a PDF or a zip, the page loads the reader for it (pdf.js, jszip). The file itself is read in the browser and is not sent there.

### Links to gnomework.ai

Nothing goes to gnomework.ai until the person presses one of these links.

| Link | What it carries |
| --- | --- |
| Upgrade (`/guided`) | A short account code, worked out from the Claude user id with SHA-256. It is kept with the payment, because a key works in one account only. |
| Get my key (`/thanks`) | The purchase number and the account code. |
| Suggest an idea (`/suggest`), How Gnomework works (`/help`) | Nothing. |
| Something's wrong? Tell us (`/report`) | The page version, after the `#`. The rest is what the person types there. |
| Check for a new version (`/open#v=`) | The page version, after the `#`. |
| On a phone: bring in a list or read an app (`/open#ask=`) | The message for Claude, after the `#`. It can hold what the person asked a gnome. |

Phones won't open the Claude app from a claude.ai link pressed inside that same app, so those links pass through gnomework.ai/open. A browser does not send the part after the `#` to a server. The script on that page does read it: it puts the message into a claude.ai link behind a button. It saves nothing and sends the message nowhere. Its only request of its own is for `version.json` in this repository. The full source is in `site-open.html` here, and can be compared with the live page.
