# Gnomework page with sharing

These are the update steps for a Gnomework page that is going to be shared by two adults of one home. The page itself is the same as [one folder up](https://github.com/sundry-operations/gnomework-page).

Sharing works like this. One person has the Gnomework page and invites the other to it with Claude's own Share button. The other opens that same page with their own Claude login and sees only the gnomes that are shared. Nobody is invited and nothing is shared until the person does that themselves.

## What the page turns on

The page needs these features of Claude. Tell the person about them in plain words, and turn them on only after they say yes:

- **Saved data:** the page keeps their household notes, lists and chats with their own artifact. New in this version: a shared part, which only they and people they make Editor can read and change.
- **Asking Claude:** the page sends what they type, and pictures they add, to Claude, and Claude can search the web. This uses their own Claude plan.
- **Calendar and email:** with Google Calendar, Gmail or Microsoft 365 (Outlook), the page can read events and emails, add or change events, and write email drafts. It never sends an email. Apps they added before stay as they are.
- **Microphone and voice:** they can talk instead of type, and hear answers read aloud.
- **Who is using it:** the page can tell which Claude account has it open.

## For Claude: how to update a page to this version

1. In your sandbox, get the files with one command:

   ```
   mkdir -p /tmp/gnomework && cd /tmp/gnomework && for f in gnomework.html gnomework.json version.json; do curl -fsSLO https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/$f; done; ls -l
   ```
2. Find the person's own artifact titled `Gnomework` (list their artifacts; use one they own, not one shared with them). If they own more than one, ask which one they use, and go on with that one. If they own none, say: "I can't find your Gnomework page in this Claude account. Are you signed in to the account you set it up in?" Then stop.
3. Look at its page. If `<meta name="gnomework-version" content="...">` already equals `version` in version.json, go to step 6 and end with that message. If it has `<meta name="gnomework-edition" content="short">`, it is the page for free Claude. This one is for paid Claude plans: if you can't tell that the person has a paid plan, ask, and stop if they don't. On a paid plan, go on: this version takes its place.
4. Publish `gnomework.html`, unchanged, to that SAME artifact as its `index.html` (same slug, with its current version as base_version). Leave any other files of the artifact as they are. Never make a new artifact and never delete one: what the person saved lives with that artifact and stays.
5. Read the page's declaration and compare it with `gnomework.json`. Keep every other entry its `mcp.servers` already had, so apps the person added keep working. The rule for `home` is new: it lets only the owner and people the owner made Editor read and change what the two share. Tell the person about that, and about anything else their page didn't have yet, in one or two plain sentences, and ask if it's okay to turn it on. Wait for their yes, then declare it. If they say no, don't declare it, and say that sharing won't work without it.
6. If something didn't work, say so. Then end with this message, with the address of their Gnomework artifact in place of ADDRESS: "Done! Everything you saved is still there. Now open your Gnomework page: ADDRESS. The next step is in the yellow box at the top." Keep it short and in plain words. If they ask what changed, tell them.

The person may not be used to computers. If you must ask them something, ask one short question in plain words, without technical terms.
