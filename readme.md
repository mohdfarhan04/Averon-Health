# Averon Healthcare Solutions

[www.averonhcs.com](https://www.averonhcs.com) is the public website for Averon’s provider credentialing, payer enrollment, medical billing, and practice consulting services. Visitors can browse services by specialty, explore payer information, read guides, book a call, or request a free assessment.

## Run the website locally

Use Node.js 22.14 or newer and npm. Run commands from the repository root.

For a quick desktop or mobile layout review, start only the website with the bundled guides. Leave `AVERON_CMS_URL` unset for this mode. Assessment delivery requires the contact API.

```sh
npm ci --prefix frontend
npm --prefix frontend run dev
```

Open [localhost:3001](http://localhost:3001).

## Run all three services

| Directory | Service | Local address |
| --- | --- | --- |
| [frontend](frontend/) | Next.js App Router website and assessment form | [Website](http://localhost:3001) |
| [backend](backend/) | Express API that validates submissions and writes to Google Sheets | `http://127.0.0.1:3000/api/contact` |
| [cms](cms/) | Payload CMS with SQLite for blog posts | [Admin](http://127.0.0.1:3002/admin) |

1. Run `npm ci` to install the root tools, then `npm run setup` to install dependencies for all three services.
2. In each service directory, copy `.env.example` to `.env` if the destination does not already exist. Keep credentials out of Git.
3. Set `PAYLOAD_SECRET` in `cms/.env`. Generate a unique value with `node -p "require('crypto').randomBytes(40).toString('hex')"`. The default `DATABASE_URL=file:./averon.db` uses local SQLite.
4. Run `npm run dev`. Open the [CMS admin](http://127.0.0.1:3002/admin) privately and create the first administrator.
5. Publish posts through **Posts** or follow the [CMS setup guide](cms/README.md) to seed the three starter guides. Set `AVERON_CMS_URL=http://127.0.0.1:3002` in `frontend/.env` to use the CMS. Restart the website after changing environment variables.

## Connect assessment delivery

The website sends requests to its own `POST /api/contact` route. Next.js forwards them to the Express endpoint in `AVERON_CONTACT_URL`. The form shows success after the backend confirms the spreadsheet write.

- In `backend/.env`, set `PORT=3000`, `FRONTEND_URL`, and the comma-separated `ALLOWED_ORIGINS` for your website.
- Set `SPREADSHEET_ID` and `SHEET_NAME` (default `Contacts`). Share the spreadsheet with the Google service account as an editor.
- Set `GOOGLE_CLIENT_EMAIL` and `GOOGLE_PRIVATE_KEY` only in the backend. Use a double-quoted key with escaped newlines (`\n`).
- Run `node backend/verify-sheets-connection.js` to check spreadsheet and tab access without reading or writing contact records. Confirm write access separately with a test submission using fictional business details.

## Test and build

| Root command | What it checks or runs |
| --- | --- |
| `npm test` | Exercises the form proxy and API with simulated Google Sheets responses. |
| `npm run test:site` | Uses installed Chrome and a running local website on port 3001. Checks links, images, redirects, assessment UI, and horizontal overflow at 320, 390, 768, and 1440 pixels. Form delivery is mocked. |
| `npm run build` | Builds the website and CMS for production. |
| `npm start` | Starts all three services after a successful build. Stop development servers first to free their ports. |

## Production checklist

- Set `SITE_URL` to the canonical website origin before building. Set `SITE_INDEXABLE=true` for public launch. The default blocks crawlers.
- Point `AVERON_CONTACT_URL` at the full backend endpoint and `AVERON_CMS_URL` at the CMS origin if using live posts. Both must be reachable from the website server.
- Update backend origins for the deployed domain. Verify an assessment reaches the intended spreadsheet.
- Keep the CMS database on persistent storage, back it up, and plan schema migrations. The CMS start script binds to loopback on port 3002. Configure hosting or a reverse proxy accordingly.
- Check the navigation, booking link, and assessment form on desktop and mobile against the deployed site.
