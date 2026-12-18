import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import PlayContent from "./PlayContent";

/**
 * Prototype of the archetype game (docs/archetype-game-design.md). The chapter
 * text is an English draft, so other locales 404 until it is translated.
 */
export default async function PlayPage() {
  const locale = await getLocale();
  if (locale !== "en") notFound();

  return <PlayContent />;
}
