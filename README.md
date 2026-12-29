# CDMIT website

Next.js 16 · React 19 · TypeScript · Tailwind v4

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build (includes type check)
    npm run lint

## Forms and newsletter
All four forms (professional application, general enquiry, children's registration, newsletter) submit to **Netlify Forms**
and are forwarded to Make.com and Excel by webhook. Setup steps: `docs/FORMS_AND_NEWSLETTER_SETUP.md`.

- Field list for Netlify detection: `public/__forms.html` (must match `src/lib/forms/schemas.ts`)
- No environment variables are required. The Make.com webhook is configured inside Netlify, never in this code.
- `NEXT_PUBLIC_SITE_URL` is optional and defaults to https://cdmit.com.ng.

## Where content lives
- `src/data/site.ts` — legal name, company number, contact details, certificate / internship / delivery statements
- `src/data/programmes.ts` — all programmes. Add `duration`, `tuition`, `level`, `projects`, `audience` per programme as they are confirmed; pages update automatically
- `src/data/departments.ts` — the six programme categories

## Updating an existing repository (avoid stale files)
Copying a new version over an old repository does not delete files that were removed. To list leftovers:

    comm -13 <(sort docs/expected-files.txt) <(git ls-files src public | sort)

Delete anything it prints (for example `src/lib/forms/actions.ts` and `src/lib/forms/deliver.ts`, which were removed when forms moved to Netlify Forms).
