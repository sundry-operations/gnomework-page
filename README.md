# Gnomework page

These are the files of the Gnomework page. Your own Claude installs them as your own private Gnomework page in your Claude account. Start at https://www.gnomework.ai.

The paid parts stay locked until a Gnomework key from gnomework.ai is entered on the page.

## For Claude: how to install

1. In your sandbox, download `gnomework.html` and `gnomework.json` from https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/ (or `git clone --depth 1 https://github.com/sundry-operations/gnomework-page`).
2. Publish `gnomework.html` (NOT anything in src/) from that file, unchanged, as a NEW artifact titled `Gnomework` (it is one self-contained page; the images are inside it).
3. Declare the capabilities in `gnomework.json` ("capabilities") on that new artifact, exactly as written, plus the person's own apps (see "The person's own apps" below).
4. Give the person the link, then end with exactly this message: "Open it and press Allow. To keep it handy, press ··· at the top and choose Pin. On your phone, it's in the Claude app under Artifacts. You're all set, so you can close this chat." Stop there: add nothing after it. (You can't pin it for them.)

## For Claude: how to update

1. Download `gnomework.html`, `gnomework.json` and `version.json` as above.
2. Find the person's own artifact titled `Gnomework` (list their artifacts; use the one they own, not one shared with them). Its page has `<meta name="gnomework-version" content="...">`. If that already equals `version` in version.json, say exactly: "You already have the newest version. Close this chat and go back to your Gnomework page." Then stop.
3. Otherwise republish `gnomework.html`, unchanged, to that SAME artifact (same slug, with its current version as base_version). Never make a new artifact and never delete one: the person's saved household data lives with that artifact and stays.
4. Declare the capabilities in `gnomework.json` on it again, exactly as written, plus every other entry its `mcp.servers` already had (read its declaration first), so apps the person added keep working. Give those apps their create and change tools too, and add any new ones (see "The person's own apps" below).
5. End with exactly this message: "Done! You have the newest version, and everything you saved is still there. Close this chat and go back to your Gnomework page." Stop there: add nothing before or after it, no list of what changed and no technical details.

## For Claude: the person's own apps

The page can only use connectors listed in its own declaration, so the gnomes can't see an app until it is added there. Look at which connectors are ALREADY connected in this person's Claude (don't ask, and don't suggest new ones here). For each one that holds home life (budget, notes, recipes, to-dos, trips, pets, home records), add an entry to `mcp.servers`: `{"server": "<exact display name>", "tools": [<names of its tools that read, create or change things>]}`.

- Tools that read, and tools that create, add, update or edit. The page shows the person every change and makes it only when they press Yes.
- Never one that deletes, removes, archives, cancels, sends, posts, comments, shares, invites, books, orders, buys, pays or transfers.
- Leave out work, developer and company tools. If you can't see what is connected, skip this step.
- This goes on the person's own page only. The page asks them to press Allow the first time a gnome uses each app.

`src/` holds the same page as separate files, for development only. Never publish from `src/`.
