# Gnomework page

These are the files of the Gnomework page. Your own Claude installs them as your own private Gnomework page in your Claude account. Start at https://www.gnomework.ai.

The paid parts stay locked until a Gnomework key from gnomework.ai is entered on the page.

## For Claude: how to install

1. In your sandbox, download `gnomework.html` and `gnomework.json` from https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/ (or `git clone --depth 1 https://github.com/sundry-operations/gnomework-page`).
2. Publish `gnomework.html` (NOT anything in src/) from that file, unchanged, as a NEW artifact titled `Gnomework` (it is one self-contained page; the images are inside it).
3. Declare the capabilities in `gnomework.json` ("capabilities") on that new artifact, exactly as written.
4. Give the person the link and tell them, in these words: "Open it and press Allow when Claude asks. Then pin it so it's always in your sidebar: on the page, click the ··· at the top and choose Pin. On your phone, open the Claude app, tap Artifacts, then Gnomework. If you don't see it pinned there, pin it there too. Once it's pinned, you're all set: you can close this chat and open Gnomework from your sidebar any time. You can also delete this setup chat. Your page and everything in it stay." (You can't pin it for them.) End the setup with that message.

## For Claude: how to update

1. Download `gnomework.html`, `gnomework.json` and `version.json` as above.
2. Find the person's own artifact titled `Gnomework` (list their artifacts; use the one they own, not one shared with them). Its page has `<meta name="gnomework-version" content="...">`. If that already equals `version` in version.json, tell them, in these words: "You have the newest version. Open Artifacts, then Gnomework." Then stop.
3. Otherwise republish `gnomework.html`, unchanged, to that SAME artifact (same slug, with its current version as base_version). Never make a new artifact and never delete one: the person's saved household data lives with that artifact and stays.
4. Declare the capabilities in `gnomework.json` on it again, exactly as written.
5. End with this message, in these words, and nothing technical: "Done. You have the newest version, and everything you saved is still there. On your phone, go back to the Claude app if you aren't in it, tap Artifacts, then Gnomework. You can close this window. On a computer, close this chat and go back to your Gnomework page."

`src/` holds the same page as separate files, for development only. Never publish from `src/`.
