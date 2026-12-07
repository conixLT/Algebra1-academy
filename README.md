# Algebra 1 Academy

A student-friendly, multi-page Florida Algebra 1 study platform designed for GitHub Pages.

## Included
- Student classroom dashboard
- Florida Algebra 1 course modules and individual lesson pages
- Lesson completion tracking
- Randomized practice questions with feedback
- Interactive graphing lab, slope calculator, and quadratic formula helper
- Study library and formula reference
- Student support ticket interface
- Restricted administrator console UI
- Local demo mode using browser storage
- Optional Supabase schema for shared accounts, tickets, and progress

## Run locally
Open `index.html` in a browser, or use a local static server. No build step is required.

## Publish with GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the folder zip itself).
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment and open the generated URL.

All page and asset links are relative, so the project can be hosted from a repository subpath.

## Demo mode and account security
Without Supabase, progress and tickets are saved in the current browser only. Local demo accounts are not secure and do not sync between students or devices. Do not use local demo mode for real student accounts or private support conversations.

The administrator account must NOT be hardcoded into JavaScript, HTML, or the GitHub repository. Anyone can inspect files hosted by GitHub Pages. To create the requested administrator account safely:
1. Create a Supabase project.
2. Run `database/schema.sql` in the Supabase SQL editor.
3. In Supabase **Authentication → Users**, create the administrator user using the intended email and set the password privately in the dashboard.
4. Copy that user's UUID.
5. In the SQL editor, run the following, replacing the UUID and username:
   `update public.profiles set username = 'Cnnrlemaster', role = 'admin' where id = 'YOUR-AUTH-USER-UUID';`
6. The administrator signs in through `login.html` using the email and password configured in Supabase. The profile displays the username `Cnnrlemaster`.

Never put a service-role key or password in this repository. Only the Supabase project URL and anon/public key belong in the browser.

## Connect Supabase
1. Add the Supabase JavaScript v2 library to each page before `js/config.js` or load it from a shared script.
2. Set `supabaseUrl` and `supabaseAnonKey` in `js/config.js`.
3. Initialize `window.supabaseClient = window.supabase.createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey)` in a small initialization script loaded before `js/auth.js`.
4. For production, connect the ticket and progress page functions to the Supabase tables in `database/schema.sql`. The current ticket and progress UI uses local demo storage until those data adapters are connected.

## Curriculum note
This is an instructional starter curriculum with Florida Algebra 1 topic groupings and example benchmark-family labels. Verify exact benchmark identifiers, required content, and current EOC specifications against current Florida Department of Education publications before representing the site as officially endorsed or fully benchmark-complete.
