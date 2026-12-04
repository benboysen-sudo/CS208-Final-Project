# Downtown Donuts Website

A prototype website for Downtown Donuts, a family-owned donut and coffee shop that has been open since 1992. It has a landing page, a menu, an About Us page, and a customer comments page where visitors can read and post comments. This is my CS208 final project, built on the course's Node/Express/MariaDB starter code.

## Pages

| Page | Route | What it does |
|---|---|---|
| Home | `/` | Hero, highlights, hours, and ordering links (UberEats, DoorDash, GrubHub) |
| Menu | `/menu` | Full menu built from `data/menu.js` |
| About Us | `/about` | The shop's story and values |
| Comments | `/comments` | Read, post, and page through customer comments |

## Setup Instructions

These steps are for GitHub Codespaces, which is how I ran and tested the project. TODO: add the exact Codespace steps you used if they differ.

1. **Open the repo in a Codespace.** On the GitHub repo page choose Code, then Codespaces, then Create codespace.
2. **Install and start MariaDB** (only needed once per Codespace):

   ```bash
   ./setup_scripts/install_db.sh
   ```

   Answer the prompts like this: switch to unix_socket authentication **n**, change the root password **Y** and set it to `12345`, and **Y** for the rest.
3. **Make sure `root` can log in with a password.** The app connects as `root` with password `12345` (hardcoded in `bin/db.js`). On my Codespace the install script's password step did not take effect and the app failed with `Access denied for user 'root'@'localhost'`. Running this fixed it:

   ```bash
   sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED VIA mysql_native_password USING PASSWORD('12345'); FLUSH PRIVILEGES;"
   ```

   Check it works (this should print a number, not an error):

   ```bash
   mysql -u root -p12345 -e "SELECT 1;"
   ```
4. **Create the comments table:**

   ```bash
   sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
   ```

   Enter `12345` when asked for the password. This creates the `cs208demo` database and the `comments` table.
5. **(Optional) add sample comments.** The first file adds 3 comments. The second adds 25 more, so you can see pagination:

   ```bash
   mysql -u root -p12345 < ./setup_scripts/seed_comments.sql
   mysql -u root -p12345 < ./setup_scripts/seed_many_comments.sql
   ```
6. **Install dependencies and start the server:**

   ```bash
   npm install
   npm start
   ```
7. **Open the site.** Codespaces shows a pop-up for port 3000. Click it to open the site, then go to `/comments`.

If the database is not running, the site still loads. The comments page shows a friendly "couldn't load" message. Start MariaDB with `sudo service mariadb start` and restart the app with `npm start`, because the app only connects when it starts.

## Design Decisions

1. **Custom HTML menu instead of embedding the PDF.** The client's email says mobile-friendliness is a top priority. A PDF is awkward to read on a phone, so I built the menu as a real page from the PDF's items and prices. The data lives in `data/menu.js` and the Pug page loops over it, so a price change is one edit. The coffee prices are in a real table so screen readers can read each size.
2. **Strict use of the brand guidelines.** The brief and the client's email both require following the Brand Guidelines. All the colors and fonts are CSS variables in `brand.css`. Dark Green is used for dark sections, Saffron for dividers and decoration, black text on Seasalt, and I never use a black background. Italianno is only used for the "Downtown Donuts" name in headings, and Montserrat is used for everything else. The guide printed Cool Gray with the same hex code as Saffron, which looks like a typo, so I picked a placeholder gray and only use it for thin borders.
3. **Server-side pagination with ordinary links.** The comments page uses `?page=2` links and `LIMIT`/`OFFSET` in the SQL. I chose this over a "Load More" button because it works without JavaScript, the back button behaves normally, and the server only sends 10 comments at a time.
4. **Validation on the server, not just the browser.** The form is only a convenience, and anyone can send a request without it. All the real rules (trimming, required fields, length limits, stripping HTML) are in `utils/validateComment.js`, and the page's character counter reads the same limits from the server.
5. **A shared Pug layout.** The header, nav, footer, and skip link are written once in `views/layout.pug`, and each page only fills in its own content.

## Edge Cases

| Scenario | What happens |
|---|---|
| **Server or API is unreachable** | The browser's `fetch` fails or times out after 10 seconds and the form shows "We couldn't reach the server. Check your connection and try again in a moment." The button re-enables. If the database is down when the page loads, the page shows a friendly notice (HTTP 503). Visitors never see error codes or stack traces. |
| **Comment with only whitespace** | The server trims the text and rejects it with "Comment is required." Nothing is stored. The same applies to input that is only HTML tags. |
| **Extremely long input (10,000 characters)** | A live counter shows how far over the limit the text is (for example `10000 / 500 (9500 over the limit)`). The server rejects it with "Comment must be 500 characters or fewer." Nothing is stored, and the visitor's text stays in the box so they can shorten it. |
| **Rapid double-click on Submit** | The script ignores a second submit while one is already in flight, and the button is disabled and says "Posting...". When I clicked three times quickly, one comment was stored. |

## How a Comment Gets Posted (data flow)

This is the path from clicking Submit to the comment appearing on the page, for the demo.

1. The visitor clicks **Post Comment**. `public/javascripts/comments.js` stops the normal form submit and disables the button.
2. The script sends the name and message as JSON with `fetch` to `POST /api/comments`.
3. `routes/commentsApi.js` passes the body to `validateComment` in `utils/validateComment.js`, which strips HTML tags, trims, and checks required fields and length limits. If anything fails, the server answers 400 with a message for each bad field.
4. If it is valid, the route inserts the row with `INSERT ... VALUES (?, ?)`. The question marks keep the user's text out of the SQL itself. The database fills in `created_at` with `CURRENT_TIMESTAMP`, so the browser cannot choose the time.
5. The route reads the row back and replies 201 with the comment as JSON, including a "2 minutes ago" style label from `utils/formatComment.js`.
6. The script builds the new comment on the page with `textContent` (not `innerHTML`) and puts it at the top of the list.
7. When the page is loaded fresh, `routes/comments.js` runs a `COUNT(*)`, works out how many pages there are, loads one page of comments with `LIMIT 10 OFFSET n`, and renders `views/comments.pug`, which escapes everything it prints.

## Challenges & Learnings

1. **The app could not log in to the database.** On the Codespace the comments page would not load, and the log showed `ER_ACCESS_DENIED_NO_PASSWORD_ERROR` for `root`, with `DB middleware id: null` on every request. The tables and sample rows existed (I checked with `sudo mysql`), so I first re-ran the SQL scripts and restarted the app, which changed nothing. The cause was that MariaDB's `root` user logs in through the Linux user (unix socket), not a password, while `bin/db.js` uses the password `12345`. I fixed it by switching `root` to password login with `ALTER USER ... IDENTIFIED VIA mysql_native_password`. I learned that `sudo mysql` working does not mean the app can connect, and the app connects only once at startup, so it must be restarted after the database is fixed.
2. **The Codespace crashed with `Cannot find module './routes/comments'`.** The code worked on my computer, but I had committed `app.js` without the new files, because Git ignores new files until they are added with `git add`. The Codespace only had what was pushed. I fixed it by adding and pushing the missing files. I now check `git status` for `??` (untracked) files before pushing.
3. **Stopping cross-site scripting without double-escaping.** I had to decide where to sanitize. If the server HTML-escaped text before storing it, Pug would escape it again when rendering and visitors would see `&lt;` on the page. Instead, the server strips HTML tags before saving, the Pug page escapes output, and the front-end script uses `textContent`. That gives three layers without garbled text. TODO: describe anything you tried first.

## Citations

See [CITATIONS.md](CITATIONS.md).
