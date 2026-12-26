import { Program, Recording } from "@/db/types"
import { getDownloadName, getDownloadUrl } from "@/lib/archive"
import Image from "next/image"
import { FC } from "react"

const DownloadButton: FC<{
  rec: { recordings: Recording; programs: Program | null }
  /** Keeps the icon black on the light paper cards in the dark theme. */
  onPaper?: boolean
  className?: string
}> = ({ rec: { recordings, programs }, onPaper = false, className = "" }) => (
  <a
    href={getDownloadUrl(recordings.fileUrl)}
    download={getDownloadName(recordings, programs)}
    title="скачать"
    aria-label={`скачать «${recordings.episodeTitle}»`}
    className={`flex shrink-0 items-center justify-center rounded-md transition-transform duration-150 ease-in-out focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none active:scale-95 sm:hover:scale-110 ${className}`}
  >
    <Image
      src="/assets/download.png"
      alt=""
      width={256}
      height={256}
      className={`size-full ${onPaper ? "ignore-invert" : ""}`}
    />
  </a>
)

export default DownloadButton
