# Rachel Portfolio Website

Portfolio website — Sanity CMS + Next.js

## Getting Started

### 1. Create a Sanity Project

1. Create a new project at [sanity.io/manage](https://www.sanity.io/manage)
2. Create a `.env.local` file:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-08-28
```

3. Configure CORS:

```bash
npx sanity cors add http://localhost:3000 --credentials
```

4. Deploy the schema:

```bash
npx sanity schema deploy
```

### 2. Run the Development Server

```bash
# Website (localhost:3000)
npm run dev

# Sanity Studio (localhost:3333) — CMS management
npm run studio
```

Studio is also available at `/studio`.

## CMS Structure

### Project

| Field | Type | Description |
|------|------|-------------|
| `tag` | string | Single-character identifier (h, r, s, *) |
| `title` | string | Project title |
| `subtitle` | string | Subtitle shown after `\|` in the title |
| `year` | string | Year (e.g. 2026, 2025-) |
| `categories` | references | Category references |
| `order` | number | Sort order in the index |
| `description` | Portable Text | Detail text shown when a row is expanded |
| `url` | url | External link |
| `images` | image[] | Image gallery (full / half layout) |

### Category

| Field | Type | Description |
|------|------|-------------|
| `title` | string | Category name (e.g. web, research) |
| `slug` | slug | URL-friendly identifier |
| `order` | number | Sort order in the filter list |

### Color Pack

| Field | Type | Description |
|------|------|-------------|
| `title` | string | Pack name |
| `hColor` | string | Color for the "hebin" clock hand |
| `rColor` | string | Color for the "rachel" clock hand |
| `sColor` | string | Color for the "shin" clock hand |
| `order` | number | Sort order |

### Site Settings

| Field | Type | Description |
|------|------|-------------|
| `sidebarText` | text | Sidebar description text |
| `sidebarLink` | url | Sidebar link URL |
| `sidebarLinkLabel` | string | Link label (e.g. "in here") |

## Font

Print Sans (`font/FAIRE-PrintSans-Regular.woff2`) — copied to `public/fonts/`

## Behavior

- Homepage: project index table (tag, projects, year, categories)
- Row click: expands project details (text, URL, images) below the row
- Other rows: dimmed to gray
- Column header click: sort
- Clock logo: live EST clock with rotating tag-colored labels

## CMS Backup & Seed

| Command | Safety | Purpose |
|---------|--------|---------|
| `npm run seed:backup` | Safe | Export published Studio content + images to a local backup |
| `npm run seed:restore` | Requires typing `RESET` | Restore CMS from the latest backup |
| `npm run seed:reset` | Requires typing `RESET` | Overwrite CMS with text-only `seed.ndjson` (images not included) |
| `npm run seed` | Safe | Import missing seed documents only |
| `npm run dev` | Safe | Does not modify CMS data |

After editing content in Studio, publish your changes, then run:

```bash
npm run seed:backup
```

Backups are stored locally in `scripts/seed-backup.tar.gz` and `scripts/backups/` (gitignored).
