import { withSerwist } from "@serwist/turbopack";
import { execSync } from "node:child_process";
import { NextConfig } from "next";
import { ARCHIVE_ORIGIN, ARCHIVE_PROXY_PATH } from "./lib/archive";

function shortCommitSha(): string {
  const sha = process.env.GIT_COMMIT_SHA;
  if (sha) return sha.slice(0, 7);
  try {
    return execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const nextConfig: NextConfig = {
  env: {
    GIT_COMMIT_SHA: shortCommitSha(),
  },
  async rewrites() {
    return [
      {
        source: `${ARCHIVE_PROXY_PATH}/:file`,
        destination: `${ARCHIVE_ORIGIN}/:file`,
      },
    ];
  },
};

export default withSerwist(nextConfig);
