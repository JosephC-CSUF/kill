# Changes from DIT-frontend-database

- Removed server/ and src/api.js; no HTTP API or SQLite remains.
- package.json: removed server command and proxy; dependencies unchanged.
- src/storage.js: browser-only account registration, login, logout, post creation and retrieval. Uses localStorage, sessionStorage and Web Crypto.
- App.js: reads current account from browser storage and handles logout locally.
- login.js: calls local registration/login functions instead of API requests.
- feed.js: loads saved posts on initialization and saves new posts locally; preserves composer and image preview; formats dates locally.
- App.test.js: removed fetch mock because no API exists.
- README.md: updated startup instructions and limitations.
- Original HTML, CSS, sidebar and assets preserved.

Verification: archive integrity and storage module syntax checked. Full React build and browser interactions not verified in this environment.

## Five-page update
- App.js selects the page by URL and refreshes the current account after edits.
- sidebar.js points Profile to /profile.
- feed.js reuses postcard.js for post display and replies.
- postcard.js displays replies, accepts new replies and deletes the current user's replies.
- explore.js searches posts/authors and sorts by reply count; replies.js filters conversations.
- profile.js edits biography and picture URL, displays activity and join date for new accounts.
- settings.js edits account details, verifies current password for password changes, saves theme and confirms account deletion.
- storage.js adds reply and account operations; account deletion removes associated posts and replies. Existing storage keys remain compatible.
- App.css retains original rules and appends page controls and dark theme overrides.
- No new dependencies. No backend. Popularity is based on replies, not likes. Existing accounts without a join date do not display one.
- Browser build and interaction tests have not been run in this environment.
