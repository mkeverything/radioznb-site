import { Program, Recording } from "@/db/types"

/** Public bucket with the recordings (no trailing slash). */
export const ARCHIVE_ORIGIN =
  "https://s3.eu-central-003.backblazeb2.com/radioznb-archive"

/**
 * Same-origin path proxied to `ARCHIVE_ORIGIN` (see rewrites in `next.config.ts`).
 * Browsers ignore `<a download>` for cross-origin files and would open them instead.
 */
export const ARCHIVE_PROXY_PATH = "/archive"

export function getDownloadUrl(fileUrl: string): string {
  return fileUrl.startsWith(`${ARCHIVE_ORIGIN}/`)
    ? `${ARCHIVE_PROXY_PATH}${fileUrl.slice(ARCHIVE_ORIGIN.length)}`
    : fileUrl
}

export function getDownloadName(
  recording: Recording,
  program?: Program | null,
): string {
  const name = [program?.name, recording.episodeTitle]
    .filter(Boolean)
    .join(" – ")
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  const extension = recording.fileUrl.match(/\.\w+$/)?.[0] ?? ".mp3"
  return `${name}${extension}`
}
