import Link from "next/link";
import { VideoBand } from "./VideoBand";
import type { ClipKey } from "@/lib/media";

/** Service as a full-width moving photograph with the copy on the scrim. */
export function ServiceBand({ clip, title, text, href = "/services", linkLabel, blend }: {
  clip: ClipKey; blend?: "top" | "bottom" | "both"; title: string; text: string; href?: string; linkLabel?: string;
}) {
  return (
    <VideoBand id={clip} blend={blend} className="flex min-h-[78svh] items-end md:min-h-[72svh]">
      <div className="wrap w-full pb-10 md:pb-16">
        <h3 className="reveal h1 max-w-[16ch] !text-[clamp(2rem,5.2vw,4.5rem)]">{title}</h3>
        <p className="reveal mt-4 max-w-[34rem] text-lg text-paper/85">{text}</p>
        <p className="reveal mt-6"><Link href={href} className="btn btn-white">{linkLabel ?? `About ${title.toLowerCase()}`}</Link></p>
      </div>
    </VideoBand>
  );
}
