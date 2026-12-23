/**
 * What the editor needs from the page it runs on. The three portfolio sites carry the same editor; this file,
 * `preview.tsx`, the first block of `editor.module.css` and `src/lib/editor-site.ts` are what differs between them.
 */
import { suspendReveals } from "@/components/motion/useReveal";
import type { Latest } from "@/data/view";
import { DESKTOP, useMediaQuery } from "@/hooks/useMediaQuery";
import { refreshScrollMap } from "@/lib/scene/scroll-map";

/** Once, when edit mode opens: the reveal animations stop for the visit. */
export function onEditStart(): void {
  suspendReveals();
}

/** Shortly after the page's height changed (an edit, the panel opening): the journey is measured again. */
export function onLayoutChange(): void {
  refreshScrollMap();
}

/** Wide enough for the side panel beside the text (it covers the 3D half; globals.css makes room in the sections that use the whole width); below, the form is a bottom sheet. */
export function useSidePanel(): boolean {
  return useMediaQuery(DESKTOP);
}

/** The lines of the forms that speak of this site. */
export const NOTES = {
  name: (name: string) => `The iron name “${name}” is cast for the 3D hall and stays as it is.`,
  latest: ({ company, href }: Latest, line: string) =>
    !href
      ? `${company || "The latest company"} has no website in Experience, so the line shows as plain text.`
      : line.includes(company)
        ? `“${company}” in the line links to its website.`
        : `Mention “${company}” to link it to its website.`,
  experience: "Newest first. Numbering, dates and the heading’s count update by themselves; the first two companies are cast on the iron plates in the hall when you publish.",
  projects: (max: number) => `Up to ${max}: each project hangs an iron initial in the hall, added when you publish.`,
  initial: "Iron initial",
  stack: "One row per group, top to bottom; each group lights one tube in the hall when you publish.",
  city: "For search results.",
  timezone: "Drives the live local time beside your location.",
} as const;
