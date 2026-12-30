// Not secrets: they are visible in every request, and the Studio needs them in the browser.
export const projectId = requireEnv(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
);
export const dataset = requireEnv(
  "NEXT_PUBLIC_SANITY_DATASET",
  process.env.NEXT_PUBLIC_SANITY_DATASET,
);
export const apiVersion = "2026-12-01";

// Next.js only inlines variables that are written out in full, so the value is passed in.
function requireEnv(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Set ${name} in .env.local, or in your host's environment variables.`);
  }

  return value;
}
