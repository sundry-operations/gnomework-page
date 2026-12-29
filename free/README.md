# Gnomework page, version for free Claude

This folder holds the version of the Gnomework page for free Claude plans. The full page, for paid Claude plans, is [one folder up](https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/README.md).

These are the files of the Gnomework page: a Head Gnome and seven helper gnomes for running a home. Your own Claude installs them as your own private Gnomework page in your Claude account. Start at https://www.gnomework.ai.

The paid parts stay locked until a Gnomework key from gnomework.ai is entered on the page.

## For Claude: how to install

GitHub's web pages may be closed to your page reader. The files download fine in your sandbox.

1. Get the files with one command:

   ```
   mkdir -p /tmp/gnomework && cd /tmp/gnomework && for f in gnomework.html gnomework.json; do curl -fsSLO https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/free/$f; done; ls -l
   ```

   If that is blocked, use `git clone --depth 1 https://github.com/sundry-operations/gnomework-page` and use the files in its `free` folder.
2. Read `gnomework.html` the way you read any page before you publish it. It is about 255,617 characters of code, plus pictures inside it as data URLs (the whole file is about 7 million characters). To read the code without scrolling past picture data, this makes a copy with only the picture data taken out and everything else as it is:

   ```
   sed -E 's#data:image/[a-z]+;base64,[A-Za-z0-9+/=]+#[picture]#g' gnomework.html > code.txt
   ```

   Read `code.txt` from start to end, in parts as large as your tool shows at once. That takes fewer steps than many small parts, which matters on a free plan. The section "What the page sends where" below says what to expect in it.
3. Look in the person's artifacts for one of their own titled `Gnomework`. If a setup was stopped halfway, go by "If setup was stopped halfway" below, so they don't end up with two pages. Otherwise publish `gnomework.html`, unchanged, straight from the file as a NEW artifact titled `Gnomework` (served as `index.html`). Don't show or share the file in the chat first: a preview there looks like the finished page, but it can't work.
4. Declare the capabilities in `gnomework.json` ("capabilities") on that new artifact, exactly as written. The page can't answer until this is done.
5. Give the person the link, then end with exactly this message: "Your Gnomework page is ready. Close this setup chat. On a computer, open Your library, then Artifacts, then Gnomework. On your phone, open the Claude app and tap Artifacts, then Gnomework. Press Allow, and use it from there from now on." Stop there: add nothing after it. (You can't pin it for them.)

## For Claude: if setup was stopped halfway

A free plan can run out of messages during setup. When the person comes back and says "continue", or sends the setup message again, finish what is left and don't start over:

- **No Gnomework page was published yet:** go on with the step you were at. What you already read in this chat you have read. If the files are gone from your sandbox, download them again; if `gnomework.html` is not the same version as the one you were reading, read the new one.
- **The page was published, but its capabilities were not declared** (read its declaration to see): do step 4 on that same artifact, then step 5. Don't publish a second one. In a new chat, read the page first, as in step 2.
- **The page was published and its capabilities are declared:** setup is done. Do step 5 only.
- **There is a working Gnomework page from before, and the person asked for a new setup:** ask whether they want to keep using that one or want a new, empty one. Never delete the old one or publish over it.

## What comes later: the pieces

This page is the first part of Gnomework: Head Gnome with the chat, notes, to-dos, a grocery list, the dinners you mention, morning and evening brief, and reading the calendar and inbox. The rest is in separate files in the `pieces` folder: the seven helper gnomes, plan my week and the list of appointments, adding things to the calendar and looking further than a week ahead in it, using Outlook in place of Google, looking things up on the web, a second check of answers, and a few more, such as reading PDFs or picking another look for the Head Gnome. **They are not part of the first install.** The person adds one when they want it, with a button on the page that opens a new chat. Their Claude then reads that piece and adds it, going by [the README of the pieces](pieces/2026-12-29.15/README.md).

That is why the end of `gnomework.html` has a list of script files that are not there yet. The browser skips a file that isn't there. The page loads nothing from GitHub: a piece runs only after the person's Claude has put it in their own artifact.

The capabilities in `gnomework.json` are declared once, for the page with all its pieces. `desktop` lets the person install the page as an app on their computer with the Install button on it; the page asks for no access to the computer. Some are used only by pieces: `create_event` and `update_event` by the calendar piece, `webSearch` by the web piece, and Microsoft 365 by the Outlook piece.

Someone who moves to a paid Claude plan can get the full page instead: Settings, "On a paid Claude plan now?", opens a new chat that asks for the update in the README of the full page. It goes over the same artifact, so what they saved stays.

Left out on purpose, also from the pieces: the recipe box, the holiday gift tracker with deliveries (a simple gift list is in), the book club tracker, calls and voices, moving pictures, and reading or changing other connected apps. The page never sends, books, buys or pays anything, never writes email, and never deletes calendar events.

## For Claude: how to update

1. Download `gnomework.html`, `gnomework.json` and `version.json` the same way (add `version.json` to the command in install step 1).
2. Find the person's own artifact titled `Gnomework` (one they own, not one shared with them). If its page does not have `<meta name="gnomework-edition" content="short">`, it is the full page, which has more in it than this one. Never put this version over it. Say: "You have the full Gnomework page, and this update isn't for that one. Nothing was changed." Then stop.
3. See what is old. The page has `<meta name="gnomework-version" content="...">`; compare it with `version` in version.json. Then list the files of the artifact: each piece names its version in its first line. A piece is old when that is not the version under "Last changed" for it in the table of [the README of the new pieces](pieces/2026-12-29.15/README.md). If nothing is old, compare the page's declaration with `gnomework.json`: when something from that file is missing (an update can have stopped halfway), do step 5, then step 6. If nothing is missing either, say exactly: "You already have the newest version. Close this chat and go back to your Gnomework page." Then stop.
4. Replace only what is old, one file at a time, in this order: the page (`gnomework.html`, as `index.html`), `common.js`, `gnomes.js`, then the other pieces from `pieces/VERSION/`. For each: download it, read what is new in it (see "What to read in an update" below), and publish it, unchanged and under its own name, to that SAME artifact (same slug, with its current version as base_version), before you go on to the next. Right after the page itself, or first of all when the page isn't old, do step 5: a new part may need an app that the old declaration doesn't have. Leave every other file as it is, and add no pieces that weren't there. The page works after each of these steps, so a stop in between does no harm. If you run out of messages, go on with step 3 when the person comes back and says "continue". Never make a new artifact and never delete one: what the person saved lives with that artifact and stays.
5. Declare the capabilities in `gnomework.json` on it again (once in an update, right after the page, see step 4), exactly as written, plus every other entry its `mcp.servers` already had (read its declaration first), so apps the person added keep working.
6. End with exactly this message: "Done! You have the newest version, and everything you saved is still there. Close this chat and go back to your Gnomework page."

### What to read in an update

Most updates change a few lines of a file, and reading a whole file again can use up a free plan. If the file on the person's page is one of our older versions, unchanged, reading the differences shows you everything the update brings in. For the page, with the version it has now in place of `OLD`:

```
cd /tmp/gnomework && R=https://raw.githubusercontent.com/sundry-operations/gnomework-page && V=OLD && curl -fsSLO $R/main/free/versions.txt && C=$(awk -v v="$V" '$1==v{print $2"/"$3}' versions.txt) && [ -n "$C" ] && curl -fsSL $R/$C -o old.html && for f in old gnomework; do sed -E 's#data:image/[a-z]+;base64,[A-Za-z0-9+/=]+#[picture]#g' $f.html > $f.txt; done && diff -w old.txt gnomework.txt > changes.txt; wc -c changes.txt
```

Read `changes.txt` from start to end: lines with `<` go, lines with `>` come. Differences that are only spaces are left out. For a piece, the older file is `free/pieces/OLD/NAME.js` on `main`, with the version from its first line as `OLD`, if the file there names that same version; compare it with the new one in the same way.

Read the whole new file, as in install step 2, when the older version is not in `versions.txt` or its file can't be downloaded, when the file on the page may have been changed by someone since, or when the differences leave you with a question. What you publish is always the new file itself, never one you put together from the differences.

## What the page sends where

The page has no server of its own. The household notes and lists, and a log of the last 40 answers are saved in the page's own storage in the person's Claude account, under that person's private path. With the piece `more`, the page also keeps the last chats for 7 days, and its Start over button deletes all of it.

- **Claude:** what the person types or attaches, with their household notes, and calendar and inbox lines when connected, so a gnome can answer. This uses the person's own Claude plan. With the piece for a second check, most answers go to Claude twice before the person sees them.
- **The web, through Claude's own web search (only with the web piece):** one question at a time, when an answer needs a fact from outside, or for a recipe. The search never gets the notes. The gnome is told to leave private details out of the question, and the page also takes out the names in the notes, street addresses, phone numbers and emails. A town can stay in.
- **Google Calendar and Gmail:** through the person's own Claude connectors, after they press Allow. The declaration in `gnomework.json` lists every tool. Gmail is only read. In Google Calendar the page only reads, until the calendar piece is added. With it the page can add an event or move one: it shows what it would change on a card, and does nothing until the person presses Yes. It never moves an event that has other guests, and it can't delete.
- **Outlook (only with the Outlook piece):** through the person's own Microsoft 365 connector in Claude, after they press Connect Outlook and Allow. It takes the place of Google Calendar and Gmail, with the same limits: email is only read, and an event is added or moved only with the calendar piece and after a Yes.
- **cdn.jsdelivr.net:** only with the pieces: when the person attaches a PDF or a zip, the page loads the reader for it (pdf.js with the piece `more`, jszip with `common.js`). The file itself is read in the browser and is not sent there.

### Links to gnomework.ai

Nothing goes to gnomework.ai until the person presses one of these links.

| Link | What it carries |
| --- | --- |
| Upgrade (`/guided`) | A short account code, worked out from the Claude user id with SHA-256. It is kept with the payment, because a key works in one account only. |
| Get my key (`/thanks`) | The purchase number and the account code. |
| Suggest an idea (`/suggest`, in the piece `more`), How Gnomework works (`/help`) | Nothing. |
| Something's wrong? Tell us (`/report`) | The page version, after the `#`. The rest is what the person types there. |
| Check for a new version (`/open#free=`) | The page version, after the `#`. |

Phones won't open the Claude app from a claude.ai link pressed inside that same app, so those links pass through gnomework.ai/open. A browser does not send the part after the `#` to a server. The script on that page does read it: it puts the message into a claude.ai link behind a button. It saves nothing and sends the message nowhere. Its only request of its own is for `version.json` in this repository. The full source is in `site-open.html` here, and can be compared with the live page.
