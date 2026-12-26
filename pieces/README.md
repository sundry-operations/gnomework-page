# Adding a piece to a Gnomework page

The Gnomework page starts small. Every other part is one readable file in this folder. A person adds one with a button on their page, which opens a new chat with a message like: "Please add a piece to my Gnomework page: Zoo, pets. (piece: zoo, my page: 2026-12-26.8)".

## For Claude: how to add it

1. The message names the piece and the version of the person's page. Get the files, with the piece's name in place of `PIECE`:

   ```
   mkdir -p /tmp/gnomework && cd /tmp/gnomework && for f in version.json pieces/common.js pieces/PIECE.js; do curl -fsSLO https://raw.githubusercontent.com/sundry-operations/gnomework-page/claude/project-thread-61m1d7/$f; done; ls -l
   ```

   If `version` in `version.json` is not the version in the message, the page is older than this piece. Then go by "For Claude: how to update" in the [README one folder up](https://raw.githubusercontent.com/sundry-operations/gnomework-page/claude/project-thread-61m1d7/README.md), with this piece as one of the files, and stop here.
2. Find the person's own artifact titled `Gnomework` (one they own, not one shared with them) and list its files. If `PIECE.js` is already there, say exactly: "That's already on your page. Close this chat and open Gnomework again." Then stop.
3. Read the files you are going to add from start to end, the way you read any code before you publish it: `PIECE.js`, and `common.js` too if the artifact doesn't have it yet. They are plain text without pictures. The table below says how long each is and what it does.
4. Publish them, unchanged, to that SAME artifact (same slug, with its current version as base_version): `common.js` as `common.js` and `PIECE.js` as `PIECE.js`. These are new files next to the page. Leave `index.html` and every other file as they are, and remove nothing. Never make a new artifact and never delete one: the person's notes and lists live with that artifact and stay.
5. Its capabilities stay as they are: they were declared at the first install, for the page with all its pieces.
6. End with exactly this message, with the name of the part: "Done! NAME is on your page, and everything you saved is still there. Close this chat and open Gnomework again."

If you run out of messages halfway, go on where you were when the person comes back and says "continue". What you already read in this chat you have read.

## What is in each file

| File | About | Characters |
| --- | --- | --- |
| `common.js` | Goes along with the first piece, once. The longer versions of the page's own functions, which the pieces need, first-time setup of a gnome, and hiding a gnome. | 137,138 |
| `kitchen.js` | Kitchen: dinners, groceries, pantry | 89,785 |
| `money.js` | Money: bills and budget | 14,850 |
| `nest.js` | Nest: the house, repairs, papers | 23,217 |
| `party.js` | Party: birthdays, holidays, gift list | 13,563 |
| `roam.js` | Roam: trips and packing | 43,806 |
| `zoo.js` | Zoo: pets | 17,181 |
| `play.js` | Play: weekend ideas, traditions, hobbies | 18,785 |
| `week.js` | Plan my week, chores, school dates, who is where | 55,439 |
| `calendar.js` | Adding and moving things in Google Calendar, always after a Yes | 38,174 |
| `web.js` | Looking things up with Claude's web search | 27,442 |
| `check.js` | Head Gnome reads an answer again before it is shown | 12,804 |
| `more.js` | Kept chats, briefs by themselves, start over, sending an idea | 34,953 |

How a file works: its functions are ordinary scripts next to the page. At the end it calls `gwPiece("name", ...)`, which tells the page that the piece is there. Before the page opens, it runs what each piece added. `common.js` replaces some short functions of the first page by longer ones, by giving them the same names. It also holds short stand-ins for pieces that are not there.

What the page sends where, with and without the pieces, is in the [README one folder up](https://raw.githubusercontent.com/sundry-operations/gnomework-page/claude/project-thread-61m1d7/README.md). No piece sends anything to a server of Gnomework. The calendar piece changes Google Calendar only after the person pressed Yes on a card that shows the change.
