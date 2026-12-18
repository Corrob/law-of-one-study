import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalyst (prototype) | Law of One Study Companion",
  description: "An early prototype of a card game for learning the archetypes of the Ra Material.",
  // Draft content: keep it out of search results until it is ready.
  robots: { index: false, follow: false },
};

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
