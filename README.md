# Gnomework page

These are the files of the Gnomework page. Your own Claude installs them as your own private Gnomework page in your Claude account. Start at https://www.gnomework.ai.

The paid parts stay locked until a Gnomework key from gnomework.ai is entered on the page.

## What the page turns on

The page needs these features of Claude. Tell the person about them in plain words, and turn them on only after they say yes:

- **Saved data:** the page keeps their household notes, lists and chats with their own artifact. It also has a shared part, for a partner. Only they and people they make Editor can read and change it, and it stays empty until they share something.
- **Asking Claude:** the page sends what they type, and pictures they add, to Claude, and Claude can search the web. This uses their own Claude plan.
- **Calendar and email:** optional, the page works without them. With Google Calendar, Gmail or Microsoft 365 (Outlook), the page can read events and emails, add or change events, and write email drafts. It never sends an email. Other apps they already use in Claude can be added too (see "The person's own apps" below).
- **Microphone and voice:** they can talk instead of type, and hear answers read aloud.
- **Computer app:** they can install the page as an app on their computer.
- **Saving a picture:** when they press Share this under an answer and pick Email without Gmail connected, the page saves the card as a picture. It shares nothing by itself.
- **Who is using it:** the page can tell which Claude account has it open.

## For Claude: how to install

1. In your sandbox, download `gnomework.html` and `gnomework.json` from https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/ (or `git clone --depth 1 https://github.com/sundry-operations/gnomework-page`).
2. Publish `gnomework.html` (NOT anything in src/) from that file, unchanged, as a NEW artifact titled `Gnomework` (it is one self-contained page; the images are inside it).
3. Tell the person what the page turns on (the list above, and by name any of their own apps you want to add) and ask if that is okay. Wait for their answer. After a yes, declare the capabilities in `gnomework.json` ("capabilities") on that new artifact, plus the apps they agreed to. If they don't want something, leave it out and say what won't work without it.
4. Give the person the link. If something was left out or didn't work, say so. Then tell them: "Open it and press Allow. On a computer, press ··· next to the name Gnomework at the top and choose Pin. On your phone, open the Claude app and tap Artifacts, then Gnomework. You're all set, so you can close this chat." (You can't pin it for them.)

## For Claude: how to update

1. Download `gnomework.html`, `gnomework.json` and `version.json` as above.
2. Find the person's own artifact titled `Gnomework` (list their artifacts; use the one they own, not one shared with them). Its page has `<meta name="gnomework-version" content="...">`. If that already equals `version` in version.json, say exactly: "You already have the newest version. Close this chat and go back to your Gnomework page." Then stop.
3. Otherwise republish `gnomework.html`, unchanged, to that SAME artifact (same slug, with its current version as base_version). Never make a new artifact and never delete one: the person's saved household data lives with that artifact and stays.
4. Read the page's declaration and compare it with `gnomework.json`. Keep every other entry its `mcp.servers` already had, so apps the person added keep working. If the new version turns on anything the page didn't have, or you want to add an app or give one more tools, tell the person what it is and what it can do, and wait for their yes. Then declare it. If nothing is new, declare it as it was.
5. If you turned something on, or something didn't work, say so in a sentence. Then end with: "Done! You have the newest version, and everything you saved is still there. Close this chat and go back to your Gnomework page." Keep it short and in plain words. If they ask what changed, tell them.

## For Claude: the person's own apps

The page can only use connectors listed in its own declaration, so the gnomes can't see an app until it is added there. Look at which connectors are already connected in this person's Claude. Don't suggest new ones here. Name the ones that hold home life (budget, notes, recipes, to-dos, trips, pets, home records), say what the page could read and change in them, and ask which to add. For each one they say yes to, add an entry to `mcp.servers`: `{"server": "<exact display name>", "tools": [<names of its tools that read, create or change things>]}`.

- Tools that read, and tools that create, add, update or edit. The page shows the person every change and makes it only when they press Yes.
- Never one that deletes, removes, archives, cancels, sends, posts, comments, shares, invites, books, orders, buys, pays or transfers.
- Google Calendar, Gmail and Microsoft 365 (Outlook) are in `gnomework.json` already. Leave them exactly as they are there. The page uses Microsoft 365 only if the person picks Outlook on it.
- Leave out work, developer and company tools. If you can't see what is connected, skip this step.
- This goes on the person's own page only. The page asks them to press Allow the first time a gnome uses each app.

## For Claude: how to add the iPhone widget

A Home Screen and Lock Screen widget with the Head Gnome: what's on the person's Google Calendar in the next 7 days, and the next holidays. Every date is written out, and nothing on it says "today", so it stays right when the iPhone is late with a refresh. Times follow the iPhone's own 12-hour or 24-hour setting. Widgets can't be shared, so you make it as this person's own.

1. It needs a paid Claude plan (Pro or higher), an iPhone or iPad with iOS 26.4 or later, and the newest Claude app. If they have an Android phone, say the Gnomework widget is only for iPhone for now, and stop.
2. Check that Google Calendar is connected in this Claude, before you make or read anything. If it isn't, say: "The widget shows your Google Calendar, and it isn't connected to Claude yet. Do you want to connect it?" Then wait.
   - Yes: they open Settings, then Connectors, in Claude, choose Google Calendar and sign in themselves. It is the Google account that holds their calendar, and it can be another address than the one they use for Claude. When they say it's done, check again and go on.
   - No, or they don't use Google Calendar: make no widget, because it would have nothing to read. Say that it works only with Google Calendar for now, that the Gnomework page works without it, and that they can ask for the widget again once a calendar is connected. Then stop.
   - Connected, but with no events in it: that is fine, go on. The widget shows the next holidays, and new events as they come.
3. Load your `iphone-widget-builder` skill and follow its steps for a widget with a connector, its one question about reading the calendar too. This is a finished widget to keep as it is: don't make a new design.
4. Download `widget.js` and `widget.json` from https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/widget/ into the widget's folder. Use them unchanged, except `PAGE`, `HOLIDAYS` and `LEAVE_OUT` in steps 5 to 7. For the skill's check, `sample-replies.json` is a made-up calendar in the right shape: save it as `replies.json`, and never publish it.
5. Find the person's own artifact titled `Gnomework` (one they own, not one shared with them). In `widget.js`, set `PAGE` to `https://www.gnomework.ai/open#page=` plus the last part of that artifact's link. No such page: leave `PAGE` empty. A tap that is not on a day, an event or a button opens `PAGE`.
6. In `HOLIDAYS`, keep only the holidays this household celebrates. If you can read that page's saved household data (document `data/users/<their id>/household`), use its `me.holidays` list as it is. If it has none, keep the list in the file. Read nothing else there, and put nothing else from it in the widget.
7. Read the names of their calendars once and ask which to leave off, for example a work calendar. Put those names in `LEAVE_OUT`, exactly as Google shows them. If they want all of them, leave it empty.
8. Run the skill's check. Two lines are known and wanted: `design(small)` about how much room the controls take (nearly all of the small widget opens Gnomework), and `design(extraLarge)` about an empty area at the right side (the short lines of the list). Don't change the layout or the code for them. If the check asks to mend it, add an empty comment line at the end of `widget.js` and run it once more. Then create the widget as a NEW artifact titled `Head Gnome Calendar`. Never put it in the `Gnomework` page's artifact.
9. End with how to add it, in the skill's words: Access, Add it, Lock Screen, Settings. Say that a tap on an event opens it in Google Calendar, a tap on a holiday opens that day there, and a tap anywhere else, on the Head Gnome too, opens a small gnomework.ai page with the button "Open my Gnomework". In the small size every tap does that, except on the two small arrows. (With `PAGE` empty, leave that out.) Tell them to open the new widget once in the Claude app on their iPhone and tap Allow if it asks, before they look for it: on a real iPhone a new widget was missing from the list under Edit Widget until it had been opened there. Add: "Still gray after two minutes? Remove the widget and add it again."

### The mail widget

A second widget in the same look: the person's unread Gmail of the last 7 days, without ads and social mail. A Claude widget can use only one app, so mail has its own. Make it only if Gmail is connected in their Claude and they say yes to it. No Gmail connected: don't bring it up, unless they ask for mail; then they connect it the same way as the calendar. Else, after the calendar widget, ask once, "Do you want your mail on a matching widget too?"

1. Follow the steps above with the files in `widget-mail/` in place of `widget/`. Set the same `PAGE` in its `widget.js`. It has no `HOLIDAYS` or `LEAVE_OUT`; use the rest unchanged. The skill's one question is about reading their Gmail.
2. Create it as another NEW artifact, titled `Head Gnome Mail`.
3. Say that a tap outside the emails opens Gnomework, the same way as on the calendar, and in the small size every tap does, except on the two small arrows. A tap on an email opens it in Gmail, or in the browser if the Gmail app is signed in to another account. A widget can't open Apple Mail.
4. Say how to place both, and let them choose: the biggest size (it fills a screen, iOS 27) on two screens side by side, or both in medium or large in one spot, by dragging one on top of the other and swiping between them. The biggest size can't be put in one spot.
5. Say that mail can take 15 to 60 minutes to show, that "Checked" says when it last looked, and that the round arrow checks now.

### Changing a widget they already have

1. Change the same artifact, and make a second one only for step 4. Keep `hosts`, the connector and its tools as they are if you can, so they don't have to allow anything new.
2. Don't tell them it arrives by itself. On a real iPhone, a change still wasn't there after more than an hour. Give them this step: "Open the widget once in the Claude app. If the Home Screen still shows the old one, remove it and add it again." The round arrow on the widget only loads new events or mail, not a new version. For a widget that stays gray or keeps asking for permission, see "Gray, or needs your permission" below. If it is still gray after those steps, it is most likely too heavy for the iPhone. The gnome drawing weighs the most. Add no detail to `FACE`, and give the calendar no `timeline`: it has one picture on purpose. With a second one for the new day it was twice as heavy and did not load on a real iPhone.
3. On the calendar widget, the biggest size says how many calendars and events it read. "No events found" with events in their calendar means the reading failed: say so, and don't call it a free day.
4. If a calendar widget from before December 27, 2026 loses the Head Gnome after midnight, or a changed one stays gray or old after all these steps: make it once more from the files here as a NEW artifact with the same title, have them open it in the Claude app and tap Allow if it asks, then touch and hold the widget, tap Edit Widget and pick the new one. Only when it shows, ask if you may delete the old one.

### Gray, or "needs your permission"

The Home Screen can keep an old picture although the widget works. Give the person one step at a time, and stop when it loads:

1. Open the widget in the Claude app, tap Allow if it asks, and wait until the events or mails show there. Then look at the Home Screen again.
2. Still gray after two minutes: "Remove the widget from the Home Screen and add it again." That deletes nothing in Claude. On a real iPhone this helped where picking the widget again under Edit Widget did not.
3. Still gray, or still "This widget needs your permission": touch and hold it, tap Edit Widget and pick another widget. Wait until that one shows, then pick the Gnomework one again. Don't have them turn off its access under Permissions: that deletes the widget's data.

`src/` holds the same page as separate files, for development only. Never publish from `src/`.
