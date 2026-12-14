import type { NextConfig } from "next";

// Invite links (www.apilagame.com/c/<token>, /t/<token>) are served by the
// apila-invite worker (Apila repo, workers/invite). So is the file iOS reads
// to open those links in the app. These rewrites pass the requests on to it,
// so the links carry this domain. The worker's page uses the preview image
// and icon in public/invite.
const invite = "https://apila-invite.apila-photos.workers.dev";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  rewrites() {
    return [
      { source: "/c/:token", destination: `${invite}/c/:token` },
      { source: "/t/:token", destination: `${invite}/t/:token` },
      { source: "/.well-known/apple-app-site-association", destination: `${invite}/.well-known/apple-app-site-association` },
    ];
  },
};

export default nextConfig;
