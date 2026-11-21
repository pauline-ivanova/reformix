/**
 * Organization.knowsAbout — site-wide expertise from leaf registry + category hubs.
 * Canon: docs/schema-contracts.md
 */

import {
  LEAF_SERVICES,
  LEAF_SERVICE_GROUP_LABELS,
  LEAF_SERVICE_GROUP_ORDER,
} from '../zonas/leaf-services'

export function organizationKnowsAbout(): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  const add = (value: string) => {
    const trimmed = value?.trim()
    if (!trimmed || seen.has(trimmed)) return
    seen.add(trimmed)
    out.push(trimmed)
  }

  for (const groupId of LEAF_SERVICE_GROUP_ORDER) {
    add(LEAF_SERVICE_GROUP_LABELS[groupId])
  }
  for (const leaf of LEAF_SERVICES) {
    add(leaf.label)
  }
  return out
}
