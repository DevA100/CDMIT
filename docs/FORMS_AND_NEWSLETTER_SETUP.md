# Connecting the CDMIT forms to Excel (Netlify Forms + Make.com)

## How it works

    Visitor submits a form
      → the website validates it and posts it to Netlify Forms (path /__forms.html)
      → Netlify stores it and calls your Make.com webhook (configured in Netlify)
      → Make.com adds a row to the correct Excel table

No Microsoft login, API key or webhook URL exists in the website code. All of that lives in Netlify and Make.com.

| Website form | Netlify form name | Excel destination |
|---|---|---|
| Professional Programme Application | `professional-application` | Application Spreadsheet |
| General Enquiry | `general-enquiry` | Enquiry Spreadsheet |
| Children's Registration | `children-registration` | Children's Registration Spreadsheet |
| Newsletter (separate) | `cdmit-newsletter` | Newsletter list (your choice) |

## 1. Deploy and confirm Netlify found the forms
1. Deploy the site. Netlify reads `public/__forms.html` at build time.
2. In Netlify: **Project → Forms**. You should see all four form names above. If Forms is off, enable **Form detection** (Project configuration → Forms).
3. Forms must be detected before submissions work, so do this first and submit a test entry on the live site.

If you ever add or rename a field on a website form, add or rename it in `public/__forms.html` and in `src/lib/forms/schemas.ts`. The two must match.

## 2. Create the Make.com webhook
1. In Make.com create a scenario starting with **Webhooks → Custom webhook**. Copy its URL.
2. In Netlify: **Project configuration → Notifications → Form submission notifications → Add notification → Outgoing webhook**.
3. Choose one form, paste the Make webhook URL, and save. **Repeat for each of the four forms** (the same URL can be used for all four).
4. Submit a test on the live site, then in Make click **Run once** so Make learns the data structure.

Each submission arrives with `form_name` (the Netlify form name) and the field values inside `data`. Confirm the exact structure in Make's captured sample.

## 3. Route to the right spreadsheet
After the webhook add a **Router** with one route per form, each with a filter on `form_name`:

- `professional-application` → Excel 365 **Add a Row to a Table** (Application Spreadsheet)
- `general-enquiry` → Excel 365 **Add a Row to a Table** (Enquiry Spreadsheet)
- `children-registration` → Excel 365 **Add a Row to a Table** (Children's Registration Spreadsheet)
- `cdmit-newsletter` → wherever you keep subscribers (Excel table, Mailchimp, Brevo and so on)

Make's Excel module needs each spreadsheet saved in OneDrive or SharePoint, with the data formatted as a **Table** (Insert → Table) and a header row.

## 4. Columns to create (map each to `data.<field>`)

**Application Spreadsheet** (`professional-application`)
`name, email, phone, country, ageGroup, programme, background, consent, submission_id` + Netlify's `created_at`

**Enquiry Spreadsheet** (`general-enquiry`)
`name, email, phone, topic, message, consent, submission_id` + `created_at`

**Children's Registration Spreadsheet** (`children-registration`)
`guardianName, relationship, email, phone, country, childFirstName, ageGroup, programme, isGuardian, consent, submission_id` + `created_at`

**Newsletter** (`cdmit-newsletter`)
`firstName, email, interests, marketingConsent, submission_id` + `created_at`

`interests` is one text value with the chosen interests separated by commas. Ticked boxes arrive as `Yes`.

**What the values look like**
- `phone` always includes the country code, written like `(+234) 704 395 5397`. The brackets are deliberate: a value that starts with `+` is read by spreadsheets as a formula and shows `#ERROR!`.
- `country` is the full English country name, for example `Nigeria`.
- `ageGroup` is `18–24`, `25–34`, `35–44` or `45 and above` on the application form, and `Ages 7–10` or `Ages 11–15` on the children's registration form.
- `programme` is the programme name, not a code.

## 4b. Spreadsheet formula protection (important)
Spreadsheets run any cell that starts with `=`, `+`, `-` or `@` as a formula. The website now protects against this:
- Phone numbers are sent as `(+234) 704 395 5397`, so they never start with `+`.
- Any other value that starts with `=`, `+`, `-` or `@` is sent with a leading apostrophe (`'`), which forces text.

Someone could still post to Netlify directly and skip the website, so also set this in Make.com:
- **Google Sheets** module: set **Value input option** to **Raw** (not "User entered"). This stops every value being treated as a formula.
- **Excel 365** module: format every column of each table as **Text** before data arrives.

If you already see `#ERROR!` in old rows: click the cell and the original number is in the formula bar. Set the column to Plain text and retype it, or copy it again from Netlify's Forms tab.

## 5. Duplicate protection
- **On the website:** the submit button is disabled while sending, a second click or Enter key is ignored, and a retry after an error reuses the same `submission_id`.
- **In Make (recommended):** before **Add a Row**, add an Excel **Search Rows** step on `submission_id`; only continue when nothing is found. For the newsletter also search by `email` so the same person is not added twice from two devices.

## 6. Spam protection
- A hidden honeypot field (`bot-field`) is on every form; Netlify discards submissions that fill it in.
- Netlify's own spam filtering also applies. For extra protection, Netlify supports reCAPTCHA on forms (optional).
- Validation runs in the browser. Treat the spreadsheet as untrusted input and keep any Make step that emails people (for example welcome emails) behind your own checks.

## 7. Testing
- `npm run dev` **simulates** a successful send so you can test the screens. Nothing reaches Netlify locally.
- Real tests must be done on the deployed Netlify site. A form only shows its success message when Netlify accepts the submission. If Netlify rejects it, the visitor sees the error message with your email and WhatsApp number.

## 8. Newsletter notes
- Subscription happens only through the newsletter form, and only with the consent box ticked. No other form subscribes anyone.
- Every promotional email you send must include an unsubscribe link (most email tools add this automatically).
- Check your Netlify plan's monthly form-submission limit.
