import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the matching spec entry for the provided key, if any.
 *
 * @param entries - The spec entry list to search
 * @param key - The spec path key to match
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the matching spec entry.
 *
 * @param entries - The spec entry list to search
 * @param key - The spec path key to match
 * @returns The spec title, or the provided key when no entry matches
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the provided answer key.
 *
 * @param entries - The spec entry list to search
 * @param qKey - The spec path key for the question
 * @param aKey - The answer key to match
 * @returns The answer label, or the provided answer key when no match exists
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the provided answer key.
 *
 * @param entries - The spec entry list to search
 * @param qKey - The spec path key for the question
 * @param aKey - The answer key to match
 * @returns The WAF impact scores, or undefined when no match exists
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the provided answer key.
 *
 * @param entries - The spec entry list to search
 * @param qKey - The spec path key for the question
 * @param aKey - The answer key to match
 * @returns The WAF baseline scores, or undefined when no match exists
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
