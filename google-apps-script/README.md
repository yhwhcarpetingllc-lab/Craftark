# Estimate form → Google Sheet + Google Drive

The website's form posts to `/api/estimate`. That route checks the data and forwards it to a small Google Apps Script. The script adds one row per request to a Google Sheet and saves any photos or plans in a Google Drive folder. The row links to those files.

Setup takes about 10 minutes. Do it while signed in to the Google account that should own the requests (ideally the business account).

## 1. Create the Drive folder
1. In Google Drive, create a folder, for example `Estimate requests – photos`.
2. Open it and copy its id: the part of the address after `/folders/`.

## 2. Create the Sheet and paste the script
1. Create a new Google Sheet, for example `Estimate requests`.
2. Open **Extensions → Apps Script**.
3. Delete the sample code, paste the contents of `estimate-intake.gs`, and save.

## 3. Add the two settings
1. In the Apps Script editor, open **Project Settings** (gear icon) and go to **Script properties**.
2. Add these two properties:

   | Property | Value |
   |---|---|
   | `SECRET` | A long random password. Generate one; don't reuse a real password. |
   | `FOLDER_ID` | The folder id from step 1. |

## 4. Authorize the script
1. Back in the editor, choose the `setup` function and click **Run**.
2. Google asks for permission to use Sheets and Drive. Accept.
3. A `Requests` tab with the column headers appears in the Sheet.

## 5. Publish it as a web app
1. Click **Deploy → New deployment**. Choose the type **Web app** and set:
   - **Execute as:** Me
   - **Who has access:** Anyone
2. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.

"Anyone" only means the URL can be called. The script rejects any request without the `SECRET`, and nobody gets access to the Sheet or the Drive folder.

## 6. Connect the website
1. Add these two environment variables in the hosting provider (on Vercel: Project → Settings → Environment Variables):

   ```
   GOOGLE_SCRIPT_URL=<the web app URL from step 5>
   GOOGLE_SCRIPT_SECRET=<the same SECRET as step 3>
   ```

2. Redeploy the site.
3. For local testing, put the same two lines in `.env.local`. That file is not committed.

## Changing the script later
After editing the code, publish it again with **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL. If you choose **New deployment** instead, you get a new URL and have to update `GOOGLE_SCRIPT_URL`.

## Limits
- **Files:** up to 8 per request. Photos are resized in the browser to about 2000px before sending, so a typical phone photo arrives at roughly 0.3–1 MB.
- **Size:** the whole request must stay under 4 MB, because serverless hosts such as Vercel cap requests at about 4.5 MB. Visitors who need to send more can email the files.
- **Formulas:** text that starts with `=`, `+`, `-` or `@` is stored as plain text, so nothing typed into the form can run as a formula in the Sheet.
