# Deployment Notes

## Front end

Deploy the front end with GitHub Pages:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select `main` as the branch and `/(root)` as the folder, then save.
4. Push changes to `main` and check the Pages deployment under **Actions**.

Site: <https://aaronsarasota04.github.io/mgt3745-final-aaronsarasota04/>

## Worker

The Cloudflare Worker is `mgt3745-hw4`.

Worker: <https://mgt3745-hw4.arahim.workers.dev>

The worker uses:

- Secret: `GEMINI_API`
- D1 database: `mgt3745-entries`
- Wrangler configuration: `worker/wrangler.toml`

From `worker/`, authenticate and set the Gemini secret:

```sh
npx wrangler login --device
npx wrangler deploy
npx wrangler secret put GEMINI_API
```

The device flow prints a URL and code in the terminal. Open the URL, enter the code if it is not prefilled, and approve Wrangler. It avoids the localhost callback that can fail in remote environments. For local environments where the callback is reachable, `npx wrangler login` also works. Deploy the Worker before setting its secret. Wrangler prompts for the secret value. Never put the API key in source code.

## Clean Checkout

1. Push the site to `main` and configure GitHub Pages as described above.

2. Change to the worker directory and authenticate Wrangler:

   ```sh
   cd worker
   npx wrangler login --device
   ```

   Wrangler prints a URL and a short code. Open the URL and approve the login; this device authorization flow does not use a localhost callback and works in remote environments such as Codespaces. Verify authentication with:

   ```sh
   npx wrangler whoami
   ```

3. Check whether the D1 database already exists:

   ```sh
   npx wrangler d1 list
   ```

   If `mgt3745-entries` already exists, do not create another database. If it does not exist, create it:

   ```sh
   npx wrangler d1 create mgt3745-entries
   ```

4. Make sure `database_name` and `database_id` in `worker/wrangler.toml` identify the intended database. If you created a new database, copy its returned ID into `database_id`. Keep the binding name as `DB`; the Worker accesses this database as `env.DB`.

5. If you created a new database, initialize its table:

   ```sh
   npx wrangler d1 execute mgt3745-entries --remote --file=../schema.sql
   ```

   Then inspect the `entries` columns (for a new or existing database):

   ```sh
   npx wrangler d1 execute mgt3745-entries --remote --command='PRAGMA table_info(entries);'
   ```

   `schema.sql` uses `CREATE TABLE IF NOT EXISTS`, so it does not recreate an existing `entries` table. Check the `PRAGMA` output for the `API Output` column. Add it only if it is missing:

   ```sh
   npx wrangler d1 execute mgt3745-entries --remote --command='ALTER TABLE entries ADD COLUMN "API Output" TEXT;'
   ```

6. Deploy the Worker, then set its Gemini secret:

   ```sh
   npx wrangler deploy
   npx wrangler secret put GEMINI_API
   ```

   Wrangler prompts for the secret value. The secret name must be `GEMINI_API`, matching the Worker code.

7. Wait for the GitHub Pages deployment in **Actions**, then open the front-end URL.

If the worker name or account is different, update the worker endpoint in `app.js`.
