import Image from "next/image";
import type { ToolScreen } from "../tools";

export function Phone({
  screen,
  alt,
}: {
  screen: ToolScreen | "home" | "home-dark";
  alt: string;
}) {
  return (
    <div className="phone">
      <Image
        unoptimized
        loading="eager"
        src={`/website-assets/screenshots/${screen}.png`}
        width={780}
        height={1688}
        alt={alt}
      />
    </div>
  );
}
