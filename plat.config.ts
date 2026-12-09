import { defineApp } from "@ericminassian/platform/config";

// What the platform runs: the static site Astro builds, and nothing else. `plat` evaluates this file.
const app = defineApp({
  name: "website",
  description: "My personal website",
  web: {
    static: "dist",
    build: "astro build",
    // Every page is a file of its own (Astro writes /projects as projects/index.html), so a path
    // without one is a 404, not the home page.
    spa: false,
  },
  // Visitors, page views, Core Web Vitals and errors, measured in browsers: the platform adds its
  // script to every page as it deploys, with no cookies. Every session is also recorded for replay
  // in the console, up to the platform's daily cap; browsers sending Global Privacy Control aren't.
  analytics: { replay: true },
});

export default app;

declare module "@ericminassian/platform/config" {
  interface Register {
    app: typeof app;
  }
}
