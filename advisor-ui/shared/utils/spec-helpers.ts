import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry whose path matches the provided key.
 *
 * @param entries - The list of available spec entries
 * @param key - The key to match against each entry path
 * @returns The matching spec entry, or undefined when nothing matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the matching spec entry.
 *
 * @param entries - The list of available spec entries
 * @param key - The question key to look up
 * @returns The spec title, or the key when no entry or title is available
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the matching question and answer keys.
 *
 * @param entries - The list of available spec entries
 * @param qKey - The question key to look up
 * @param aKey - The answer key to match
 * @returns The answer label, or the answer key when no match is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the matching question and answer keys.
 *
 * @param entries - The list of available spec entries
 * @param qKey - The question key to look up
 * @param aKey - The answer key to match
 * @returns The WAF impact scores, or undefined when no match is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the matching question and answer keys.
 *
 * @param entries - The list of available spec entries
 * @param qKey - The question key to look up
 * @param aKey - The answer key to match
 * @returns The WAF baseline scores, or undefined when no match is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
