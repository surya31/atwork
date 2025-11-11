import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { withSuperjson } = require("next-superjson");

const config = {
  experimental: {
    serverActions: true
  },
  transpilePackages: ["@yololand/config", "@yololand/db", "@yololand/analytics"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default withSuperjson()(config);
