import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds a spec entry whose path ends with the provided key.
 *
 * @param entries - Spec entries to search
 * @param key - Path suffix to match
 * @returns The matching spec entry, or undefined if none is found
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the question title for the provided spec key.
 *
 * @param entries - Spec entries to search
 * @param key - Spec path suffix to match
 * @returns The question title, or the key if no match is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the answer label for a question and answer key pair.
 *
 * @param entries - Spec entries to search
 * @param qKey - Spec path suffix for the question
 * @param aKey - Answer key to locate
 * @returns The answer label, or the answer key if no match is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF impact scores for a question and answer key pair.
 *
 * @param entries - Spec entries to search
 * @param qKey - Spec path suffix for the question
 * @param aKey - Answer key to locate
 * @returns The WAF impact scores, or undefined if no match is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF baseline scores for a question and answer key pair.
 *
 * @param entries - Spec entries to search
 * @param qKey - Spec path suffix for the question
 * @param aKey - Answer key to locate
 * @returns The WAF baseline scores, or undefined if no match is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
