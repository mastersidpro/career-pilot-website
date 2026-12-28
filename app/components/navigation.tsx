import Link from "next/link";
import Image from "next/image";

export const links = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "faq", label: "FAQ" },
];

export function Brand({ dark = false }: { dark?: boolean } = {}) {
  return (
    <Link href="/#overview">
      <Image
        unoptimized
        src={
          dark
            ? "/website-assets/brand/logo-on-dark.png"
            : "/website-assets/brand/logo-on-light.png"
        }
        width={192}
        height={40}
        alt="CareerPilot"
      />
    </Link>
  );
}
