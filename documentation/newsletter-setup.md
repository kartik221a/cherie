# Letters from Cherie — Google Sheets setup (beginner friendly)

The newsletter stores subscribers **directly in a private Google Sheet**, through a
small Google Apps Script web app. There is **no database, no backend, no paid
service** — this is the whole architecture:

```
Website form  →  hidden iframe POST  →  Google Apps Script Web App  →  private Google Sheet
                                      ←  postMessage response  ←
```

Follow these steps once (about 10 minutes).

---

## 1. Create the spreadsheet

1. Go to [sheets.new](https://sheets.new) and create a blank spreadsheet.
2. Name it something like **"Letters from Cherie — Subscribers"**.
3. Copy the spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/`**`THIS_PART_IS_THE_ID`**`/edit`

You do **not** need to create columns — the script creates the sheet and headers
automatically the first time it runs:

| Subscriber ID | Email | First Name | Subscription Date | Source | Subscription Status |
| --- | --- | --- | --- | --- | --- |

## 2. Add the Apps Script

1. In the spreadsheet, open **Extensions → Apps Script**.
2. Delete the sample code, then paste the full contents of
   [`scripts/google-apps-script/Code.gs`](../scripts/google-apps-script/Code.gs).
3. At the top of the file, replace `PASTE_YOUR_SPREADSHEET_ID_HERE` with the ID
   from step 1. (Safer alternative: Project Settings ⚙️ → Script Properties →
   add property `SPREADSHEET_ID` with the ID as the value.)

## 3. Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Choose the type **Web app**.
3. Configure:
   - **Description:** `Letters from Cherie newsletter`
   - **Execute as:** `Me` (the spreadsheet owner)
   - **Who has access:** `Anyone`
   - *Why "Anyone":* visitors must be able to submit the form without signing in.
     They still cannot open your spreadsheet — the script runs as you, and the
     sheet stays private.
4. Click **Deploy** and approve the permissions (Google will warn that the app is
   unverified — click *Advanced → Go to project*; it is your own script).

## 4. Copy the URL into the website

The deployment ends in `/exec`, e.g.
`https://script.google.com/macros/s/AKfy.../exec`.

1. In the website project, create or edit `.env.local`:
   ```
   NEXT_PUBLIC_NEWSLETTER_ENDPOINT=https://script.google.com/macros/s/AKfy.../exec
   ```
2. Restart the dev server / redeploy.

## 5. Test everything

| Test | How | Expected |
| --- | --- | --- |
| New subscription | Submit a fresh email on the site | Row appears with status `Active`, site shows the success message |
| Duplicate email | Submit the same email again | No new row; site shows "already on the list" |
| Invalid email | Submit `not-an-email` | Site shows the invalid message, nothing saved |
| Unsubscribe + re-join | Set the row's status to `Unsubscribed`, submit again with the consent box ticked | Status becomes `Resubscribed`, "welcome back" flow |
| Spam (honeypot) | Inspect the form, fill the hidden `company_website` field, submit | Site shows success but **no row is saved** |
| Rate limit | Submit the same email more than 3× in 10 min | `rate_limited` response |
| Too-fast bot | Block JavaScript, POST instantly | Rejected when `elapsed_ms < 1500` |

You can also run the `testSubscribe` function inside the Apps Script editor to
verify the script can reach the sheet.

## 6. Things to know (quotas & permissions)

- Apps Script **free quotas** are generous for this use case (~20,000 URL Fetch /
  runtime calls per day for consumer accounts) — a growing newsletter is fine.
- Each time you edit the script you must **Deploy → Manage deployments → Edit →
  New version** for changes to go live on the existing URL.
- If you redeploy as a *new* deployment, the URL changes — update
  `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`.
- The sheet stays **private** at all times. Never share it publicly, and never
  put the spreadsheet ID into frontend code as a credential (the ID alone does
  not grant write access — the deployed script does, running as you).
