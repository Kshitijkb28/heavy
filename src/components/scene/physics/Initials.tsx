"use client";

/**
 * The four iron project initials F / Y / R / S hanging beside their projects at z −24 / −29 / −34 / −39 (DESIGN.md §3;
 * the beams, the follow spot and this list all read `INITIALS` in the world layout), the same hang system as the name;
 * each is its own registry group (the project id) so `pushAll(m, "yot")` works.
 */
import { useMemo } from "react";
import { projects } from "@/data/resume";
import { TIER_CONFIGS } from "@/lib/contracts";
import { useUI } from "@/store/ui";
import { INITIALS } from "@/components/scene/world/layout";
import { HangSystem } from "./HangSystem";
import { layoutWord, useGlyphWarmup, type LetterSlot } from "./letters-bridge";

export const INITIAL_X = INITIALS.x;
export const INITIAL_Y = 2.5;
export const INITIAL_Z: readonly number[] = INITIALS.zs;
export const INITIAL_SCALE = 2.2;
export const INITIAL_MASS = 18;

export function initialId(projectId: string): string {
  return `initial-${projectId}`;
}

export interface InitialsProps {
  curveSegments?: number;
  reflections?: boolean;
  anisotropy?: boolean;
  castShadow?: boolean;
}

export function Initials({ curveSegments: curveSegmentsProp, reflections, anisotropy, castShadow }: InitialsProps) {
  const tier = useUI((s) => s.tier) ?? "mid";
  const cfg = TIER_CONFIGS[tier];
  const curveSegments = curveSegmentsProp ?? (cfg.curveSegments || 4);
  const ready = useGlyphWarmup(projects.map((p) => p.initial).join(""), curveSegments);
  const perProject = useMemo(
    () =>
      ready
        ? projects.map((p, i): LetterSlot[] => {
            const slot = layoutWord(p.initial, [INITIAL_X, INITIAL_Y, INITIAL_Z[i] ?? -24 - 5 * i], INITIAL_SCALE, curveSegments)[0];
            return [{ ...slot, id: initialId(p.id) }];
          })
        : null,
    [ready, curveSegments],
  );

  if (!perProject) return null;
  return (
    <>
      {projects.map((p, i) => (
        <HangSystem
          key={p.id}
          slots={perProject[i]}
          group={p.id}
          scale={INITIAL_SCALE}
          mass={INITIAL_MASS}
          curveSegments={curveSegments}
          reflections={reflections ?? cfg.reflections}
          anisotropy={anisotropy ?? cfg.anisotropy}
          castShadow={castShadow ?? cfg.shadows}
        />
      ))}
    </>
  );
}
