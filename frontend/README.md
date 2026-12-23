# Averon Health frontend

Next.js App Router recreation of the supplied homepage wireframe. The original
spacing, responsive styles, SVG branding, images, and placeholder copy are retained.

## Run locally

Use Node.js 20.9 or newer. From this directory:

```sh
npm install
npm run dev
```

Open http://localhost:3001. Run `npm start` separately in `../backend` for
assessment delivery. The Next.js POST handler at `/api/contact` forwards
business contact details to the Express service at
`http://127.0.0.1:3000/api/contact`. Set the server environment variable
`AVERON_CONTACT_URL` to the full backend endpoint when hosted separately.
Use a separate port for the frontend. Keep Google credentials in the backend.
The form shows success only after the backend confirms the Sheets write.
The Express rate limit applies to the proxy address, so account for shared
traffic when deploying.

```sh
npm run build
npm start
```

## Editing

- `app/page.jsx` composes the homepage sections.
- `components/` contains each section, shared SVG symbols, and the header/footer.
- `app/globals.css` contains the wireframe styles and responsive breakpoints.
- `app/layout.jsx` defines fonts and metadata; `public/` serves static files.
- `app/practice.css` styles the navigation, enrollment walkthrough and contact section.
- `components/PortalPreview.jsx` uses illustrative records only.

Verify the supplied figures, timeline and compliance claims before launch.
Search indexing is disabled during preview.

## Demo booking and branding

`components/DemoBooking.jsx` embeds the public Cal.com event
`https://cal.com/averon-healthcare-solutions-y8i3ut/30min`. Desktop and mobile
"Book a call" links point to `#book-a-call`. Cal.com handles availability,
time zones, attendee details and booking confirmation.
The calendar includes a direct booking link if embedding is blocked.

`components/BrandLogo.jsx` uses the supplied, unmodified `public/averon-mark.png`
with a cropped SVG viewport to omit its outer padding, alongside a text wordmark.
It is shared by the header, footer, portal preview.

Use Cal.com for future scheduling requests. Public profile inspection confirmed
30-minute (`30min`) and 15-minute (`15min`) event links. This does not authenticate
the agent. Per https://cal.com/docs/agent-quickstart, agent access requires adding
the hosted MCP server in the Codex client's configuration:

```toml
[mcp_servers.calcom]
url = "https://mcp.cal.com/mcp"
```

Complete Cal.com's OAuth sign-in (or account creation) in the client, then list
event types through the connected MCP tools to verify authenticated access.
No API key or OAuth token belongs in frontend code or this repository.

## Motion and photography

The enrollment walkthrough uses illustrative data and updates only when
a visitor selects a step. Motion respects reduced-motion preferences.
The practice support and About pages use the same illustrative Pexels
photograph (4266934). It does not depict Averon employees.
