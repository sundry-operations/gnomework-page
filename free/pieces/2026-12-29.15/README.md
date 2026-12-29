# Adding a piece to a Gnomework page

The Gnomework page starts small. Every other part is one readable file in this folder. A person adds one with a button on their page, which opens a new chat with a message like: "Please add a piece to my Gnomework page: Zoo, pets. (piece: zoo, my page: 2026-12-29.15)".

## For Claude: how to add it

1. The message names the piece, and this folder holds the pieces for page version 2026-12-29.15. Look the piece up in the table below: it needs `common.js`, and some need `gnomes.js` too (`look` and `outlook` need neither). Get the files, with the piece's name in place of `PIECE` (leave out `gnomes.js` for a piece that doesn't need it):

   ```
   mkdir -p /tmp/gnomework && cd /tmp/gnomework && for f in common.js gnomes.js PIECE.js; do curl -fsSLO https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/free/pieces/2026-12-29.15/$f; done; ls -l
   ```

2. Find the person's own artifact titled `Gnomework` (one they own, not one shared with them) and list its files. If `PIECE.js` is already there, say exactly: "That's already on your page. Close this chat and go back to your Gnomework page." Then stop.
3. Read the files you are going to add from start to end, the way you read any code before you publish it: `PIECE.js`, and of the files it needs, those that the artifact doesn't have yet. Files that are already in the artifact stay as they are, and `index.html` is not changed. They are plain text without pictures, except `look.js`: its pictures are data URLs at the end. To read its code without scrolling past them: `sed -E 's#data:image/[a-z]+;base64,[A-Za-z0-9+/=]+#[picture]#g' look.js`. Publish the file as it was downloaded, with the pictures in it. The table below says how long each is, what it does, and in which version it last changed. The first line of a file names that version, so it can be older than this folder.
4. Publish them, unchanged, to that SAME artifact (same slug, with its current version as base_version): each under its own name, such as `common.js` and `PIECE.js`. These are new files next to the page. Leave `index.html` and every other file as they are, and remove nothing. Never make a new artifact and never delete one: the person's notes and lists live with that artifact and stay.
5. Its capabilities were declared at the first install, for the page with all its pieces, so they normally stay as they are. For `outlook`, read the declaration: if Microsoft 365 is not in it (a page from before December 29, or an update that stopped halfway), declare the capabilities in [gnomework.json](https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/free/gnomework.json) on it again, exactly as written, plus every other entry its `mcp.servers` already had.
6. End with exactly this message, with the name of the part: "Done! NAME is on your page, and everything you saved is still there. Close this chat and go back to your Gnomework page."

If you run out of messages halfway, go on where you were when the person comes back and says "continue". What you already read in this chat you have read.

## What is in each file

| File | About | Needs | Characters | Last changed |
| --- | --- | --- | --- | --- |
| `common.js` | Goes along with the first piece, once. The longer versions of some of the page's own functions, which the pieces need. | | 56,070 | 2026-12-28.10 |
| `gnomes.js` | Goes along once with the first piece that needs it. What the helper gnomes share: job cards, first-time setup, lists saved from a chat, hiding a gnome. | `common.js` | 66,037 | 2026-12-28.10 |
| `kitchen.js` | Kitchen: dinners, groceries, pantry | `common.js`, `gnomes.js` | 89,712 | 2026-12-28.10 |
| `money.js` | Money: bills and budget | `common.js`, `gnomes.js` | 14,851 | 2026-12-26.17 |
| `nest.js` | Nest: the house, repairs, papers | `common.js`, `gnomes.js` | 23,218 | 2026-12-26.17 |
| `party.js` | Party: birthdays, holidays, gift list | `common.js`, `gnomes.js` | 13,564 | 2026-12-26.17 |
| `roam.js` | Roam: trips and packing | `common.js`, `gnomes.js` | 43,797 | 2026-12-29.15 |
| `zoo.js` | Zoo: pets | `common.js`, `gnomes.js` | 17,182 | 2026-12-26.17 |
| `play.js` | Play: weekend ideas, traditions, hobbies | `common.js`, `gnomes.js` | 18,786 | 2026-12-26.17 |
| `week.js` | Plan my week, appointments and documents, chores, school dates, who is where | `common.js`, `gnomes.js` | 58,108 | 2026-12-28.10 |
| `check.js` | Head Gnome reads an answer again before it is shown | `common.js`, `gnomes.js` | 12,746 | 2026-12-28.10 |
| `calendar.js` | Adding and moving things in the calendar, always after a Yes, and looking further than a week ahead | `common.js` | 41,862 | 2026-12-29.15 |
| `outlook.js` | Outlook calendar and email in place of Google Calendar and Gmail | | 23,011 | 2026-12-29.15 |
| `web.js` | Looking things up with Claude's web search | `common.js` | 27,405 | 2026-12-28.10 |
| `more.js` | Kept chats, reading PDFs, briefs by themselves, taking things out of the notes, start over, sending an idea | `common.js` | 43,116 | 2026-12-28.13 |
| `look.js` | Eight looks to pick from for the Head Gnome, in the chat, the header and the garden picture, and as the icon of the page installed as an app | | 12,700, plus pictures | 2026-12-29.21 |

How a file works: its functions are ordinary scripts next to the page. At the end it calls `gwPiece("name", ...)`, which tells the page that the piece is there. Before the page opens, it runs what each piece added. `common.js` and `gnomes.js` replace some short functions of the first page by longer ones, by giving them the same names. They also hold short stand-ins for pieces that are not there.

What the page sends where, with and without the pieces, is in the [README of the page](https://raw.githubusercontent.com/sundry-operations/gnomework-page/main/free/README.md). No piece sends anything to a server of Gnomework. The calendar piece changes the calendar only after the person pressed Yes on a card that shows the change.
