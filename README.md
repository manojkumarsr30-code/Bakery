# RELAX BAKERY
npm install && npm run dev  (build: npm run build)
Product images are Unsplash URLs in lib/products.ts; swap for your own photos in /public for production.

## Email notifications

The order and contact forms send requests through the server-side
`/api/relax-bakery` route to a Google Apps Script web app. Configure only these
two environment variables in the Next.js hosting environment:

```text
GOOGLE_APPS_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
GOOGLE_APPS_SCRIPT_SHARED_SECRET=your-long-random-secret
```

In the Apps Script project, add a Script Property named
`GOOGLE_APPS_SCRIPT_SHARED_SECRET` with the same secret value. Deploy `Code.gs`
as a Web App that executes as the deploying account and accepts requests from
anyone; the shared secret authorizes requests. Then use its `/exec` URL above.
Order emails are sent from the executing Apps Script account to the customer's
checkout email address. Contact enquiries are sent to the executing account.
The secret is only read by the Next.js API route and Apps Script; it is not
included in frontend code or API responses.

`place_order` sends a customer order email with catalog-derived product details.
Orders containing products without configured prices are sent as order requests
with pricing marked for confirmation. Redeploy the Apps Script Web App after
updating `Code.gs` so it uses the latest validation and email handling.
`contact_enquiry` sends a separate contact email. The Apps Script handler uses
MailApp only and does not store submissions in Sheets, a database, or external
storage.
