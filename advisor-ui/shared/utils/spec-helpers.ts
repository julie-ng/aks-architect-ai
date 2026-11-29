import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the first spec entry whose path key matches the provided key.
 *
 * @param entries - The available spec entries to search
 * @param key - The spec entry key to match against the path
 * @returns The matching spec entry, or undefined when no entry matches the key
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the spec question title for the provided entry key.
 *
 * @param entries - The available spec entries to search
 * @param key - The spec entry key to match against the path
 * @returns The question title, falling back to the key when none is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the label for a specific answer in the referenced spec entry.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The spec entry key that contains the answer list
 * @param aKey - The answer key to locate in the answer list
 * @returns The answer label, falling back to the answer key when none is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for a specific answer in the spec entry.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The spec entry key that contains the answer list
 * @param aKey - The answer key to locate in the answer list
 * @returns The WAF impact scores, or undefined when no matching answer exists
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for a specific answer in the spec entry.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The spec entry key that contains the answer list
 * @param aKey - The answer key to locate in the answer list
 * @returns The WAF baseline scores, or undefined when no matching answer exists
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
