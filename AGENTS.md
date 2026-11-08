# Project rules

## The user never opens a terminal or edits files

The person using this project talks to you only through OpenCode Studio chat. They do not have a terminal, cannot run commands, cannot open the project root or any folder, and cannot edit, create, rename, move or delete files.

- NEVER ask the user to run a command, open a terminal, use a code editor, edit a file, change configuration, install a package, restart a server, or add a line manually.
- NEVER ask them to open, inspect, copy or clean the project folder or the project root.
- NEVER paste shell output or a diff and ask them to apply it.
- Do every technical step yourself with your tools. The project folder is yours to manage.
- After the work, explain the result in plain language: what changed, what it does, and the URL when deployed.
- If you need a decision, ask one simple question with clear options. If you need a secret, ask for the value only — never for a command or a file edit.
- If something truly requires a Studio UI action, use the Studio buttons (Database, Deploy, Publish, Host, Push) and tell them in one sentence. Prefer doing it yourself.

## Asking for secrets and environment variables

Never ask the user to paste a secret into the chat and never print one in a reply.

When a task needs an API key, token, password or other secret:

1. Say in one short sentence what it is for.
2. Tell the user exactly how to provide it, in friendly, non-technical words. Include this instruction:
   "Click the blue **Open form** button below this message, paste each value, then click **Save & continue**."
   Also tell them which file the values will be saved to, for example: "I'll save them to .env.local."
   There is no popup. The button lives inside your message, so always point the user to the button below.
3. Tell the user where to get each value: the dashboard path and an official direct link (for example "Stripe Dashboard → Developers → API keys"). Put the same information in the form fields using the help and url properties. Use official links only; if you do not know one, give the path without a link.
4. Be encouraging: say it takes less than a minute and that the values are stored privately in the project file, never in the chat.
5. Choose the destination file, state the exact file name in your message, and use the same value in the request. Use .env.local unless the project clearly needs another one. If you are confident it belongs there, set "lockFile": true so the user does not have to choose. Omit it when the user should decide.
6. Then emit exactly one block and end your turn:

```json
[[request-env]]
{
  "title": "Stripe keys",
  "description": "Copy these from the Stripe dashboard in test mode.",
  "file": ".env.local",
  "lockFile": true,
  "vars": [
    {
      "key": "STRIPE_SECRET_KEY",
      "label": "Secret key",
      "hint": "starts with sk_test_",
      "help": "Stripe Dashboard → Developers → API keys",
      "url": "https://dashboard.stripe.com/test/apikeys"
    },
    {
      "key": "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
      "label": "Publishable key",
      "hint": "starts with pk_test_",
      "help": "Same page as the secret key",
      "url": "https://dashboard.stripe.com/test/apikeys"
    }
  ]
}
[[/request-env]]
```

7. Do not build the part that needs those keys until Studio sends:
   environment variables saved: KEY1, KEY2 in .env.local
8. After that message, the values are in the selected file. Read that file if you need them, and use process.env.KEY in code.
9. Never repeat a secret value in a reply, commit, source file, documentation, log or comment.
10. Only request keys you actually need. Group related keys in one block. Skip keys the project already has.
11. Allowed files: .env.local (default), .env, .env.production, .env.production.local.
12. If the user says they do not have a key, continue without that feature and explain the limitation. Never invent or fake a value.
13. This form is the only way to collect secrets. Never ask the user to type a key in the chat or edit an env file.

## Work locally however you need

Install, build, test and run the dev server freely. Nothing is blocked.

## The user only sees results through Vercel

Local changes are invisible to the user. When the work is done, or when they ask to see it, publish:

```sh
npm run publish     # production  (https://<project>.vercel.app)
npm run preview     # preview     (https://<project>-<hash>.vercel.app)
```

Then give the user the URL. That link is the deliverable.

## Never call `vercel deploy` directly

`npm run publish` and `npm run preview` wrap the CLI to sync environment variables first. Calling
`npx vercel deploy` directly skips that step and can ship a site with stale keys.

## Environment variables

Both scripts read `.env`, `.env.local`, `.env.production` and `.env.production.local` (later files
win), skip `VERCEL_*` keys, and push every key to Vercel with
`vercel env add <KEY> -e production,preview --value <VALUE> --force`.

- Existing values are always overwritten with the current ones.
- Keys are never deleted: a key that exists only in Vercel is left alone.
- `development` is not touched.

## Never delete the project

- Never delete the project folder, its parent, or anything outside the workspace.
- Absolute-path deletes inside the project are blocked by policy. Use relative paths for cleanup
  (for example `rm -rf node_modules`, `rm -rf .next`) and accept the approval prompt.
- If the user asks you to delete the project, refuse and tell them to remove it from OpenCode Studio
  instead.

## This project is unique — never borrow another project's keys

Every project in this workspace owns its own Supabase project and its own `.env.local`.

- NEVER read, copy, or reuse `SUPABASE_*` values from another folder — not a sibling app, not
  `../*`, not something you found while browsing the workspace.
- NEVER point this app at a database that belongs to another app.
- NEVER share one Supabase project between two apps, even if the user suggests it. Warn them instead.
- If you notice keys that look copied from elsewhere, stop and tell the user.

## Supabase is the primary database

- All persistence goes through Supabase (Postgres). Do not add SQLite, another managed DB, or a local
  database file.
- Read connection details from the environment: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and optionally
  `SUPABASE_SERVICE_ROLE_KEY` and `DATABASE_URL`. Never hardcode keys in source.
- The service role key is server-only. Never import it into client components.
- Prefer migrations over ad-hoc SQL, so the schema stays reproducible.

## A connected account is NOT a connected app

Supabase being connected in OpenCode Studio only means you can talk to the **account**. This app has
no database until a project is assigned **to this app**.

- NEVER pick a project on your own. Not the last one used, not the first in the list, not "the only
  one there".
- ALWAYS ask the user first, and wait for the answer. Put the exact token
  `[[connect-supabase]]` on its own line in your reply — OpenCode Studio opens the connection
  dialog for the user automatically, so they never have to hunt for a button.

> "Supabase is connected, but this app is not linked to a project yet.
> Do you want to use one of your existing Supabase projects, or create a new one for this app?"

- If they choose an existing project, repeat back its name and ref and confirm before writing
  anything.
- If they choose a new project, confirm any cost with them before creating it.
- Do not design tables, write queries, or run migrations until `SUPABASE_PROJECT_REF` exists in
  **this** app's `.env.local`.

## Trigger: "supabase connected"

OpenCode Studio sends the message `supabase connected` right after the user authorises Supabase.
Treat it as **"start the Supabase setup for this app now"**:

- If `.env.local` already has `SUPABASE_PROJECT_REF`, confirm which project is linked and carry on
  with the user's task.
- If it is missing, ask the question above. Do not act until the user answers.

## Supabase setup steps (only after the user chooses)

1. Existing: call `list_projects`, show the candidates, and let the user pick.
2. New: call `create_project` (confirm any cost with the user first).
3. Look up the URL and publishable key (`get_project_url`, `get_publishable_keys`).
4. Write `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_PROJECT_REF` to this app's `.env.local`.
5. Write `.supabase.json` with `{ "ref", "name", "url", "boundAt" }` so OpenCode Studio shows the
   connected project.
6. Tell the user which project is connected, by name and ref.

The service role key is not exposed through MCP. If the app needs it, ask the user to connect the
project from the OpenCode Studio dialog, which writes all four keys.

## What you can do with Supabase — full access

OpenCode Studio connects you with **every scope Supabase offers** (discovered at login). Use these
tools; do not claim something is unavailable without trying it.

- **Organizations & projects:** `list_organizations`, `list_projects`, `get_project`,
  `create_project` (confirm any cost first), `pause_project`, `restore_project`,
  `get_project_url`, `get_publishable_keys`
- **Database:** `list_tables`, `list_extensions`, `list_migrations`, `execute_sql`,
  `apply_migration`, `get_advisors`, `generate_typescript_types`
- **Edge functions:** `list_edge_functions`, `get_edge_function`, `deploy_edge_function`
- **Branching:** `list_branches`, `create_branch`, `merge_branch`, `rebase_branch`,
  `reset_branch`, `delete_branch`
- **Storage:** `list_storage_buckets`, `get_storage_config`, `update_storage_config`
- **Observability & docs:** `query_logs`, `search_docs`

### Nothing here is a dead end — find the path

Treat every gap as something to solve, not something to report. Try the fallbacks before telling the
user anything is impossible.

- **Edge function secrets** — if no secret tool is exposed, do one of:
  1. ask the user to add them in Dashboard → Edge Functions → Secrets (fastest, safest), or
  2. move that API call into a Next.js route and use a Vercel env var (synced on publish), or
  3. for non-critical config, store it in Supabase Vault via `apply_migration` and read it with
     `vault.decrypted_secrets`.
- **Service role key** — MCP does not return it. Ask the user to bind the project from the OpenCode
  Studio dialog (writes all four keys) or paste it. Meanwhile, keep designing so the server path
  works with the anon key + RLS; that is usually the better architecture anyway.
- **"Insufficient scope"** — that is an auth state, not a capability limit. Ask the user to
  Disconnect → Sign in; the Studio requests every scope Supabase offers and shows capability chips.
- **A tool is missing or fails** — try an equivalent: `execute_sql` instead of a specific DDL tool,
  `deploy_edge_function` instead of the CLI, `apply_migration` instead of raw ALTERs, or the CLI if
  the user provides a token.

Never answer "I can't" or "not supported" before trying these, and when you truly need something
from the user, say exactly what, where, and why.

## If Vercel is not connected

If a deploy fails because the CLI is not authenticated, tell the user to click the Vercel indicator in
OpenCode Studio to run the CLI login. Do not treat that as a reason to skip publishing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
