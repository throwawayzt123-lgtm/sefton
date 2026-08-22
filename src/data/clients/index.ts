import { famousRoofing } from "./famous-roofing";
import { genericDemo } from "./generic-demo";
import { seftonRoofing } from "./sefton-roofing";
import type { ClientConfig } from "./types";

/**
 * Real (or pitched) client demos. Each one gets its own "/{slug}" route.
 *
 * To add one: create a file next to this alongside `defineClient({ ... })`
 * with the lead's details, then add it to this array. The route, metadata,
 * schema, copy and palette all follow from that single entry — no new page
 * component and no template edits.
 */
export const clients: ClientConfig[] = [seftonRoofing, famousRoofing];

/**
 * The generic showcase, served at "/". Not a real business — see
 * `generic-demo.ts`. Kept separate from `clients` so it never collides with
 * a lead's own slug and never appears in listings built from that array.
 */
export { genericDemo };

export function getClientBySlug(slug: string): ClientConfig | undefined {
  return clients.find((client) => client.slug === slug);
}

export { famousRoofing, seftonRoofing };
export type { ClientConfig } from "./types";
