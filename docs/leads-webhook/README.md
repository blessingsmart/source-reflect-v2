# Leads sheet webhook: set-up in ten minutes

The website already posts every enquiry to `LEADS_WEBHOOK_URL` if it is set. This folder holds the Google Apps Script that turns that post into a row in the Leads spreadsheet from the Execution Playbook. Setudown owns the sheet and the script; nothing runs on a third-party automation service.

1. Open or create the Leads spreadsheet in Google Sheets (the playbook's Scorecard workbook is fine).
2. **Extensions > Apps Script.** Delete the sample code and paste the whole of `Code.gs`. Save.
3. **Project Settings (gear icon) > Script properties > Add property.** Name `SHARED_KEY`, value a long random string (for example 32 letters and digits). Save.
4. Back in the editor, run `testAppend` once. Grant the permissions it asks for (it only touches this spreadsheet). A `Leads` tab with headers and one test row appears; delete the test row.
5. **Deploy > New deployment.** Type: Web app. Description: Leads webhook. Execute as: **Me**. Who has access: **Anyone**. Deploy, then copy the Web app URL (it ends in `/exec`).
6. On the server, add to `.env`, using your key from step 3:

   ```
   LEADS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec?key=YOUR_SHARED_KEY
   ```

   then run `php artisan config:clear`.
7. Submit a test enquiry on the live site. The row appears within a few seconds. If it does not, check `storage/logs/laravel.log` for "Enquiry webhook failed" and the Apps Script **Executions** page for the error.

Notes

- "Anyone" access is required for the website to call the script without a Google login; the shared key stops anyone else from writing rows.
- If you change the code later, create a **new deployment version** (Deploy > Manage deployments > edit > New version); the URL stays the same.
- The enquiry is always saved in the website database first, so a webhook outage never loses a lead.
