# Booking form → Google Sheet + Drive

The booking form at `/book` sends each booking to a small Google Apps Script
attached to a Google Sheet. The script adds a row to the sheet and saves the
payment screenshot into a Drive folder, linking it in the row.

## One-time setup (about 5 minutes)

1. **Create the sheet.** Open <https://sheets.new> while signed in to the Google
   account that should own the bookings. Name it something like
   `Mitts Paint Party Bookings`.
2. **Add the script.** In the sheet, go to **Extensions → Apps Script**. Delete
   everything in `Code.gs` and paste in the contents of
   [`Code.gs`](./Code.gs).
3. **Set the secret.** On the `const SECRET = "..."` line, replace the
   placeholder with a long random string. Use the same value for
   `BOOKING_SCRIPT_SECRET` in step 6.
4. **Grant permissions.** Click 💾 **Save**. In the function dropdown at the
   top, pick **`setup`** and click **Run**, then allow access to your Sheets
   and Drive. If Google warns "Google hasn't verified this app", click
   **Advanced → Go to (project name)**. It's your own script.
   This creates the `Bookings` tab and the
   `Mitts Paint Party · Payment Screenshots` folder in your Drive.
5. **Deploy.** Click **Deploy → New deployment**, then the ⚙️ gear icon and
   **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
6. **Connect Vercel.** In the Vercel project, go to **Settings → Environment
   Variables** and add, for Production (and Preview if you like):
   - `BOOKING_SCRIPT_URL` = the `/exec` URL from step 5
   - `BOOKING_SCRIPT_SECRET` = the same secret as in step 3

   Then redeploy, either with **Deployments → ⋯ → Redeploy** or by pushing
   any commit.

## Changing the script later

After editing `Code.gs` in Apps Script, use **Deploy → Manage deployments →
✏️ Edit → Version: New version → Deploy**. This keeps the same URL. Using
"New deployment" instead creates a new URL, which you'd then have to update
in Vercel.

## Local development

Create `.env.local` (it's git-ignored) with the same two variables to test
the form with `npm run dev`.
