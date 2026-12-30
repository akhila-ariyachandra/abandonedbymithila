import { test as base } from "@playwright/test";

const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export const test = base.extend({
  // Gets past Vercel's Deployment Protection with a cookie. `extraHTTPHeaders` would send the secret to
  // Sanity as well, and make its cross-origin requests fail.
  context: async ({ context, baseURL }, use) => {
    if (bypassSecret && baseURL) {
      await context.request.get(baseURL, {
        headers: {
          "x-vercel-protection-bypass": bypassSecret,
          "x-vercel-set-bypass-cookie": "true",
        },
        maxRedirects: 0,
      });
    }

    // eslint-disable-next-line @eslint-react/rules-of-hooks -- Playwright's `use`, not React's.
    await use(context);
  },
});

export { expect } from "@playwright/test";
