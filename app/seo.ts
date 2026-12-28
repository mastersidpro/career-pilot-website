import type { Metadata } from "next";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
export const siteUrl = new URL(
  process.env.SITE_URL?.trim() ||
    (productionHost
      ? `https://${productionHost}`
      : "https://career-pilot-website.vercel.app"),
);

export const pages = {
  "/": {
    title: "CareerPilot | Free Resume Builder & Job Application Tracker",
    description:
      "Build a PDF resume, track job applications and practice interviews with CareerPilot, a free offline app for Filipino job seekers. No account required.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | CareerPilot",
    description:
      "Learn how CareerPilot stores your career information, what happens when you share it, and how to export or delete your data.",
  },
  "/terms-of-use": {
    title: "Terms of Use | CareerPilot",
    description:
      "Read the terms for using CareerPilot’s website, mobile app, career tools, documents and salary estimates.",
  },
};

const image = {
  url: "/website-assets/social/og-careerpilot.png",
  width: 1200,
  height: 630,
  alt: "CareerPilot — Navigate Your Career with Confidence",
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const page = pages[path];
  return {
    ...page,
    alternates: { canonical: path },
    openGraph: {
      ...page,
      type: "website",
      siteName: "CareerPilot",
      locale: "en_PH",
      url: path,
      images: [image],
    },
    twitter: {
      ...page,
      card: "summary_large_image",
      images: [image],
    },
  };
}
