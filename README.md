# TanStack Notes Example

A full-stack React dev environment that runs entirely in Docker. Node doesn't need to be installed on the host.

## About this project

This is one of three versions of the same notes app, built to compare stacks side by side. Each has the same features (notes with a TipTap rich-text editor that autosaves) and the same React UI layout, with a different back end:

- **TanStack Start + Drizzle** (this repo): TypeScript end to end, with server functions instead of a separate API
- [ASP.NET Core 10 + Dapper](https://github.com/PeteDWard/csharp-dapper-notes-example): a C# minimal API, with plain SQL migrations applied by DbUp
- [Plain PHP 8.5 + PDO](https://github.com/PeteDWard/php-notes-example): no framework, with its own router and migration script

All three run entirely in Docker on Postgres 18.

## Start

```bash
cp .env.example .env
docker compose up
```

Open <http://localhost:7020>. Startup installs dependencies, applies migrations and runs the Vite dev server with hot reload.

Vite's log says `localhost:3000`, but that's the port inside the container. Use 7020 from the host.

## Everyday commands

Run these from this folder. npm and Node commands go through the `app` container.

| Task | Command |
| --- | --- |
| Stop | `docker compose down` |
| Stop and delete the database | `docker compose down -v` |
| Add a package | `docker compose exec app npm install <package>` |
| Type check | `docker compose exec app npm run typecheck` |
| Create a migration after editing the schema | `docker compose exec app npm run db:generate` |
| Apply migrations | `docker compose exec app npm run db:migrate` |
| Browse the data in Drizzle Studio | `docker compose exec app npm run db:studio`, then open <https://local.drizzle.studio> |
| Open a `psql` shell | `docker compose exec db sh -c 'psql -U "$POSTGRES_USER" "$POSTGRES_DB"'` |

Desktop database tools can connect to `localhost:5432` with the credentials in `.env`.

## How a request flows

| File | Role |
| --- | --- |
| `src/routes/index.tsx` | The route: loads the notes and renders the view |
| `src/notes/view.tsx` | The page's markup |
| `src/notes/viewstate.ts` | A hook holding the form state and actions |
| `src/notes/editor.tsx` | The TipTap rich-text editor for each note's body, which autosaves |
| `src/notes/endpoints/` | Server functions, one per operation, which are the API between React and the database |
| `src/notes/models/note.ts` | The `Note` type, re-exported from the Drizzle schema |
| `src/db/client.server.ts` | The Drizzle connection, for server code only |
| `src/db/schema.ts` | Tables defined in TypeScript, which is the source of truth for migrations |
| `drizzle/` | Generated SQL migrations; commit these |
| `src/routeTree.gen.ts` | Generated from `src/routes/`; don't edit it |

Each UI feature gets its own folder under `src/`, laid out like `notes/`. Routes in `src/routes/` stay thin and render the feature's view.

## Changing the database

1. Edit `src/db/schema.ts`.
2. Run `db:generate` and review the new SQL file in `drizzle/`.
3. Run `db:migrate`. Migrations also run each time the stack starts.
