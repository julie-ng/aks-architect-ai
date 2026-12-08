import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry whose path ends with the given key.
 *
 * @param entries - All spec entries to search
 * @param key - The last path segment to match (e.g. a question key)
 * @returns The matching spec entry, or undefined if none matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the display title for a question's spec entry.
 *
 * @param entries - All spec entries to search
 * @param key - The question key to look up
 * @returns The spec entry's title, or the key itself if no entry matches
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the display label for a specific answer of a question.
 *
 * @param entries - All spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key within that question to look up
 * @returns The answer's label, or aKey if the question or label is missing
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF pillar impact scores for a specific answer.
 *
 * @param entries - All spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key within that question to look up
 * @returns The answer's waf_impact scores, or undefined if not found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF pillar baseline scores for a specific answer.
 *
 * @param entries - All spec entries to search
 * @param qKey - The question key to look up
 * @param aKey - The answer key within that question to look up
 * @returns The answer's waf_baseline scores, or undefined if not found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
