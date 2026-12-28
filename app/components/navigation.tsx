import Image from "next/image";

export const links = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "faq", label: "FAQ" },
];

export function Brand() {
  return (
    <a href="#overview">
      <Image
        unoptimized
        src="/website-assets/brand/logo-on-light.png"
        width={192}
        height={40}
        alt="CareerPilot"
      />
    </a>
  );
}
