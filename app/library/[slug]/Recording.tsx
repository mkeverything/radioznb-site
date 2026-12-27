"use client"

import DownloadButton from "@/components/DownloadButton"
import { Stream } from "@/components/PlayerContext"
import { Program, Recording } from "@/db/types"
import { getRecordingSeasonEpisodeString } from "@/helpers"

export default function RecordingComponent({
  rec,
  play,
}: {
  rec: { recordings: Recording; programs: Program | null }
  play: (props: Stream) => void
}) {
  if (!rec.recordings.fileUrl) return null
  const title = [rec.programs?.name, rec.recordings.episodeTitle]
    .filter(Boolean)
    .join(" – ")

  return (
    <div className="group flex w-full min-w-0 items-center justify-between gap-3 sm:gap-4">
      <button
        onClick={() => {
          play({
            title,
            src: rec.recordings.fileUrl,
            isLive: false,
          })
        }}
        className="flex min-w-0 flex-1 flex-col gap-1 text-left text-lg hover:underline sm:flex-row sm:items-end sm:gap-4 sm:text-2xl"
      >
        <span className="shrink-0 text-xs opacity-70 sm:pb-1 sm:text-sm">
          {getRecordingSeasonEpisodeString(rec.recordings)}
        </span>
        <span className="min-w-0 break-words">
          {rec.recordings.episodeTitle}
        </span>
      </button>
      {/* With a mouse the icon only shows on the hovered or focused row. */}
      <DownloadButton
        fileUrl={rec.recordings.fileUrl}
        title={title}
        className="size-9 p-2 opacity-45 group-hover:opacity-70 group-has-focus-visible:opacity-70 hover:opacity-100 focus-visible:opacity-100 sm:size-7 sm:p-1.5 [@media(hover:hover)]:group-[:not(:hover,:has(:focus-visible))]:opacity-0"
      />
    </div>
  )
}
