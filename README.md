# Dzaky Portfolio

Portfolio website dengan `Next.js App Router`, `Tailwind CSS`, dan `Sanity.io` untuk konsep visual **The Minimalist Collector**.

## Terminal Commands

```bash
npm install
copy .env.example .env.local
npm run dev
```

Jika ingin login dan menghubungkan Studio ke project Sanity kamu:

```bash
npx sanity login
npx sanity init
```

## Folder Structure

```text
.
|-- app
|   |-- globals.css
|   |-- layout.tsx
|   |-- page.tsx
|   `-- studio
|       `-- [[...tool]]
|           `-- page.tsx
|-- components
|   |-- project-grid.tsx
|   |-- site-footer.tsx
|   `-- site-header.tsx
|-- sanity
|   |-- env.ts
|   |-- lib
|   |   |-- client.ts
|   |   |-- image.ts
|   |   `-- queries.ts
|   `-- schemaTypes
|       |-- index.ts
|       `-- projectType.ts
|-- types
|   `-- project.ts
|-- .env.example
|-- .eslintrc.json
|-- .gitignore
|-- next.config.mjs
|-- next-env.d.ts
|-- package.json
|-- postcss.config.js
|-- sanity.cli.ts
|-- sanity.config.ts
|-- tailwind.config.ts
`-- tsconfig.json
```

## Sanity Schema

Schema `project` ada di:

- `sanity/schemaTypes/projectType.ts`

Field yang tersedia:

- `title`
- `slug`
- `mainImage`
- `description`
- `tags`
- `projectUrl`

## GROQ Query

Query fetch semua project ada di:

- `sanity/lib/queries.ts`

## Notes

- Jika environment Sanity belum diisi, halaman akan otomatis memakai dummy data yang realistis agar UI tetap terlihat lengkap.
- Sanity Studio tersedia di route `/studio`.
- Filter tag berjalan client-side di `components/project-grid.tsx`.
