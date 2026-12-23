# Averon blog

The CMS is separate from the contact backend. Start it in this directory with
`npm run dev` (http://127.0.0.1:3002/admin). Keep it running alongside the
frontend on port 3001 and the existing contact service on port 3000.
Create the first administrator privately on localhost before exposing the CMS.
Use Posts to create drafts, add sections and publish. Slugs are public URLs.

## Setup on a new machine

1. Run `npm ci`. The project includes a local Node binary for Payload.
2. Put a unique random PAYLOAD_SECRET in cms/.env. For example, generate
   a value with `node -p "require('crypto').randomBytes(40).toString('hex')"`.
3. Run `npm run payload -- generate:importmap`. For a new local development
   database, run `npm run payload -- run seed.ts` to import the three guides
   once. This skips matching slugs. Do not reseed after deleting a post.
4. Set AVERON_CMS_URL=http://127.0.0.1:3002 in frontend/.env.local and
   restart the frontend. Without this variable, the static guides are used.

Back up averon.db and keep the secret private. For hosting use a persistent
database, Payload migrations and a private admin setup before going live.
Set AVERON_CMS_URL on the website server to the reachable CMS origin.
No Sheets credentials belong in this project.
