import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds a spec entry by matching its final path segment to the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The path segment to match against the entry key
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the question title for a spec entry, falling back to the key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The spec entry key to lookup
 * @returns The spec title when available, or the key when no entry matches
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the answer label for a question and answer key, falling back to the answer key.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to lookup
 * @param aKey - The answer key to match within the question
 * @returns The answer label when available, or the answer key when no match is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF impact scores for a specific question and answer.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to lookup
 * @param aKey - The answer key to match within the question
 * @returns The WAF impact scores, or undefined when no matching answer exists
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF baseline scores for a specific question and answer.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to lookup
 * @param aKey - The answer key to match within the question
 * @returns The WAF baseline scores, or undefined when no matching answer exists
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
