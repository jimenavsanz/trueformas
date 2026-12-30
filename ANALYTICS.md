# TrueFormas analytics setup for Jimena

All five pages load Vercel Web Analytics on `trueformas.com` and
`www.trueformas.com`. Localhost and Vercel preview domains are excluded.
This integration adds page views only; it does not send contact-form fields or
selected research interests as custom events.

## Enable and deploy

1. Sign in to the Vercel account/team that owns the project serving
   `www.trueformas.com`.
2. Open **Analytics**, select that project, and click **Enable** if it is not
   already enabled.
3. Merge the analytics pull request into `jimenavsanz/trueformas` on `main`.
   Let the connected Vercel project deploy. If Analytics was enabled after the
   deployment, redeploy once.
4. Visit `https://www.trueformas.com/` and another page, then check the project's
   Analytics dashboard for the first visits. An ad blocker can prevent a test
   visit from being recorded.

Vercel supplies `/_vercel/insights/script.js` when Analytics is enabled and the
project has been deployed. If that URL returns 404, check steps 1–3. The script
uses the current site's project, so no Josh-owned tracking ID or API key is
embedded in the code.

The dashboard shows visitor/page-view counts, popular pages, referrers, countries,
and devices. Dashboard activation and real data collection must be verified in
Jimena's account; a successful code build alone does not confirm collection.

References: [Vercel setup](https://vercel.com/docs/analytics/quickstart),
[plain HTML example](https://github.com/vercel/examples/blob/main/solutions/html/index.html),
[dashboard guide](https://vercel.com/docs/analytics/using-web-analytics).
