# Azizur Rahman Dulu website

Bilingual website (Bangla by default, English) and admin panel for Advocate Azizur Rahman Dulu.
Next.js App Router, TypeScript, Payload 3, MongoDB and Tailwind CSS in one app.

| Address | What it is |
| --- | --- |
| `/bn`, `/en` | Public website |
| `/admin` | Admin panel |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Search engines and phone home screen |

## Run it on your computer

You need Node.js 24.22.3 or newer (or a supported version listed under `engines` in `package.json`) and a MongoDB database.

1. Use the right Node version. With nvm for Windows: `nvm use 24.24.0`
2. Install the packages: `npm install`
3. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `PAYLOAD_SECRET` and `SITE_URL`.
4. Add the starting content: `npm run seed`
5. Start: `npm run dev`, then open <http://localhost:3000>
6. Open <http://localhost:3000/admin> and create the first user. That user is an admin. There is no default password.

The seed is safe to repeat. It adds what is missing and fills empty fields. It never replaces text that somebody has edited.

`src/seed/private.json` is optional and not in Git. It holds unconfirmed facts, which the seed only adds as drafts.

### If the database does not connect

Some networks in Bangladesh block the DNS lookup behind `mongodb+srv://` addresses. In that case use the long
address with the three server names (`mongodb://host1:27017,host2:27017,host3:27017/dulu?ssl=true&replicaSet=...&authSource=admin`).
Also check that your IP address is allowed under Network Access in Atlas.

## Commands

| Command | Use |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build and server |
| `npm run typecheck`, `npm run lint`, `npm test` | Checks |
| `npm run generate:types` | Run after changing a collection or global |
| `npm run seed` | Add missing starting content |
| `node scripts/brand-images.mjs` | Redraw the icons and sharing images |

## Settings (`.env`)

| Name | Needed | Meaning |
| --- | --- | --- |
| `DATABASE_URL` | Yes | MongoDB address, with a database name |
| `PAYLOAD_SECRET` | Yes | Long random value. Changing it signs everybody out |
| `SITE_URL` | Yes | Public address without a slash at the end. Used for links, sitemap and login protection |
| `SMTP_*` | No | Email notice for new consultation requests. Requests are saved without it |
| `S3_*` | On some hosts | File storage. Without it, uploads go to the local `media` folder |

Never commit `.env`.

## Put it online

Works on any host that runs Node.js, for example a VPS, or a serverless host such as Vercel.

1. Set the variables above on the host, with the real domain in `SITE_URL` and a new `PAYLOAD_SECRET`.
2. If the host has no permanent disk (all serverless hosts), create an S3-compatible bucket and fill in `S3_*`.
   Otherwise uploaded photos and PDFs disappear at the next deployment.
3. Allow the server's IP address in MongoDB Atlas. Use a database user that can only reach this database.
4. Run `npm ci`, `npm run build` and `npm start`. The build reads the database, so it needs `DATABASE_URL`.
5. Behind Nginx or another proxy, pass on the visitor's address with
   `proxy_set_header X-Forwarded-For $remote_addr;`. The booking form uses it to limit repeated requests.
6. Create the first admin user at `/admin` right after the first start. Until then, whoever opens that page first can create it.
7. Send a test request through the contact page, check it in the admin panel, then delete it.
8. When the content is approved, tick **Allow Google and other search engines** in Site settings. Until then every page is `noindex`.

Links from the previous website (`/about`, `/services`, `/reported-case` and others) are redirected in `next.config.ts`.

## Backup

Back up two things, and keep a copy somewhere other than the server.

- **Database:** turn on Atlas backups, or run this on a schedule:
  `mongodump --uri "<DATABASE_URL>" --gzip --archive=dulu.gz`.
  Restore with `mongorestore --uri "<DATABASE_URL>" --gzip --archive=dulu.gz`.
- **Files:** copy the `media` folder, or turn on versioning in the bucket.

Backups contain clients' names and phone numbers. Store them encrypted, and delete old ones.

## Privacy rules built into the code

- Drafts are readable only by signed-in staff, on the pages and in the REST and GraphQL APIs.
- Consultation requests are created only by the form and read only by staff. Visitors' addresses are stored as a one-way code.
- The source link of a case is visible to admins only. **Such links can contain names that must not be published. Never make that field public.**
- A file marked "Staff only" is not served to visitors.

## Where things are

| Folder | Contents |
| --- | --- |
| `src/app/(frontend)/[locale]` | Public pages |
| `src/components` | Parts of the pages |
| `src/lib` | Database reads, interface text (`i18n.ts`), form rules, SEO helpers |
| `src/collections`, `src/globals`, `src/access` | Admin panel structure and permissions |
| `src/seed` | Starting content |

The guide for office staff is in `ADMIN-GUIDE.md`. What is still needed from the client is in
`CLIENT-CHECKLIST.md`, which stays on the project computer because this repository is public.
