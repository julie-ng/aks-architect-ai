import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry that matches the provided key from the entry paths.
 *
 * @param entries - The spec entries to search
 * @param key - The key to match against entry paths
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the question title for a spec entry or falls back to the key.
 *
 * @param entries - The spec entries to search
 * @param key - The question key to locate
 * @returns The question title, or the key when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the answer label for a question answer or falls back to the answer key.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to locate
 * @param aKey - The answer key to match
 * @returns The answer label, or the answer key when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF impact scores for a question answer if available.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to locate
 * @param aKey - The answer key to match
 * @returns The WAF impact scores, or undefined when no impact is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF baseline scores for a question answer if available.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to locate
 * @param aKey - The answer key to match
 * @returns The WAF baseline scores, or undefined when no baseline is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
