# SubmitSafe

SubmitSafe is a loan preparation demo built with React, Vite and Express. Compare home and education loan options, check synthetic documents, track applications and manage consent for sharing with a demo partner.
       @
**Use fictional data only.** Document extraction does not authenticate a source. Demo rates, matches and readiness scores are illustrative. No application goes to a real lender.

## Run locally

Use Node.js 22.13 or newer and npm. From the repository root, run

```sh
npm ci
npm --prefix client ci
npm run dev:all
```

Open [SubmitSafe](http://localhost:5173) and sign in with **demo@submitsafe.in** and **Demo@123**. The [health check](http://localhost:5001/api/health) should report `MOCK` and `mock-memory`.

No environment files, database server or API keys are required. The backend seeds demo accounts on startup. Restarting it clears in-memory records. Uploaded files can remain in `server/uploads/`.

For a guided walkthrough, use the [education loan demo](docs/EDUCATION_DEMO.md) with a new Riya profile or the [home loan and partner demo](docs/DEMO_SCRIPT.md) with Rahul’s account. The included PDFs match those specific names.

## Configuration

Copy [.env.example](.env.example) to `.env` only if you need overrides. Restart both services after changes.

- Vite forwards `/api` to the backend on port 5001. If upgrading from the old setup, change `PORT=5000` in the root environment and remove any stale `VITE_API_URL` in `client/.env*`. macOS can reserve port 5000.
- For alternate ports, run `PORT=5100 FRONTEND_PORT=5180 FRONTEND_URL=http://localhost:5180 npm run dev:all` and open [localhost:5180](http://localhost:5180).
- For persistent demo records, set `MOCK_DATABASE=MONGODB` and point `MONGODB_URI` at a running development database.
- AI defaults to disabled. Set `AI_PROVIDER=MOCK` for the labeled assistant demo. See the [Copilot guide](docs/COPILOT.md) for OpenAI and Groq configuration. Keep keys on the server.

## Build and verify

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start only the backend in watch mode |
| `npm run dev:web` | Start only Vite |
| `npm run build` | Build the frontend into `client/dist` |
| `npm start` | Serve the API and any existing build at [localhost:5001](http://localhost:5001) |
| `npm test` | Run backend tests. Set `TEST_MONGODB_URI` to a disposable database to include persistence |
| `npm run test:frontend` | Run Playwright with installed Google Chrome and isolated servers on ports 5055 and 5175 |

Stop the development servers before using `npm start` on the same port. Rebuild after frontend edits. For separate hosting, set `VITE_API_URL` to the full API base including `/api` before building and set `FRONTEND_URL` to the exact frontend origin.

See the [backend contracts and provider limitations](docs/BACKEND_SETUP.md) and [frontend routes and integration guide](docs/FRONTEND_SETUP.md). Keep the seeded demo local. LIVE integrations are incomplete.

## Vercel demo

The Vercel function serves Express under `/api`. The repository root is the recommended project root. A project rooted at `client` needs access to files outside that directory. Leave `VITE_API_URL` unset for same-origin requests.

Use synthetic data only. Seeded accounts share IDs across instances. The demo signing key rotates on deployment. New records and temporary uploads are instance-specific and can disappear on a cold start. For consistent accounts across instances, configure MongoDB and a private JWT_SECRET. Durable uploads require separate storage. Public demo credentials grant access to shared demo accounts.
