import { getDownloadName, getDownloadUrl } from "@/lib/archive"
import Image from "next/image"
import { FC } from "react"

const DownloadButton: FC<{
  fileUrl: string
  title: string
  className?: string
}> = ({ fileUrl, title, className = "" }) => (
  <a
    href={getDownloadUrl(fileUrl)}
    download={getDownloadName(title, fileUrl)}
    title="скачать"
    aria-label={`скачать «${title}»`}
    className={`flex shrink-0 items-center justify-center rounded-md transition duration-150 ease-in-out focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none active:scale-95 sm:hover:scale-110 ${className}`}
  >
    <Image
      src="/assets/download.png"
      alt=""
      width={256}
      height={256}
      className="size-full"
    />
  </a>
)

export default DownloadButton
