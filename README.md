# CDMIT website

Next.js 16 · React 19 · TypeScript · Tailwind v4

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build (includes type check)
    npm run lint

## Configuration (environment variables)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional. Defaults to https://cdmit.com.ng. Set only for staging or preview deployments |
| `RESEND_API_KEY` | Resend API key. Enables delivery of all form submissions by email |
| `FORMS_TO_EMAIL` | Inbox that receives enquiries, applications and registrations |
| `FORMS_FROM_EMAIL` | Verified sender address in Resend |

Without the three form variables, forms show a message pointing visitors to the email address and WhatsApp number.
Provider logic lives in `src/lib/forms/deliver.ts`.

## Where content lives
- `src/data/site.ts` — legal name, company number, contact details, certificate / internship / delivery statements
- `src/data/programmes.ts` — all programmes. Add `duration`, `tuition`, `level`, `projects`, `audience` per programme as they are confirmed; pages update automatically
- `src/data/departments.ts` — the six programme categories
