import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry whose path key matches the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The key to match against the final path segment
 * @returns The matching spec entry, or undefined if no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Retrieves the question title for the given spec key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The question key to look up
 * @returns The question title, or the key when no title matches
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Retrieves the answer label for a specific question and answer key.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key to look up
 * @returns The answer label, or the answer key when no label matches
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Retrieves the WAF impact scores for a specific question and answer key.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key to look up
 * @returns The WAF impact scores, or undefined when no impact is defined
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Retrieves the WAF baseline scores for a specific question and answer key.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key to look up
 * @returns The WAF baseline scores, or undefined when no baseline is defined
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
