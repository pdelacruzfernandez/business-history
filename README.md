# Business History: companion website

Static site for the journal *Business History* (Taylor & Francis), published with GitHub Pages at https://businesshistory.info.

## Files
- `data.js` – **all the content**: stats, editors and bios, aims and scope, instructions for authors, review process, announcements, social links. Almost every update happens here.
- `index.html` – layout and design. Only change it to alter how the site looks.
- `hero.jpg`, `logo.png` – images.
- `CNAME` – custom domain for GitHub Pages. Do not delete or rename it.

## How to make an update
1. Open `data.js` on GitHub and click the pencil icon (Edit).
2. Change only the text **between the quotation marks**. Keep the commas, brackets and quotation marks as they are.
3. If your text contains a straight double quote ("), use curly quotes (“ ”) instead.
4. Click **Commit changes**, add a short note (e.g. "Update Chris Colvin bio") and commit.
5. Wait 1–2 minutes, then reload https://businesshistory.info (use a private window if you still see the old version).
6. If the site goes blank, the edit broke the file's punctuation: open the repository's commit history, find your last commit and use **Revert**, or fix the missing comma or quote.

## Common updates
| What | Where in `data.js` |
|---|---|
| Add or change a bio | `editors` → the person's `bio: "..."` |
| Add a LinkedIn or website link | `editors` → `links: [ { text: "LinkedIn", url: "https://..." } ]` |
| Add or remove an editor | `editors` → copy an existing line and change it |
| New call for papers or news item | `announcements` → copy an existing item to the top of the list |
| Close a call | `announcements` → set `status: "Closed"` |
| Journal style sheet PDF | upload the PDF to the repository, then set `styleSheet: "file-name.pdf"` in `links` |
| Stats (acceptance rate, CABS grade) | `journal` → `stats` |
| Social media posts | `posts` (leave empty to hide the block) |

## Who does what
- Editors send changes (bios, calls, news) to the Social Media Editor.
- The Social Media Editor makes the change in `data.js`, checks the live site, and confirms.
- Check the announcements once a month and close calls whose deadlines have passed.
