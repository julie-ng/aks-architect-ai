import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry matching the provided key, or undefined when no entry matches.
 *
 * @param entries - The available spec entries to search
 * @param key - The key to match against the entry path
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the matching spec entry, or the input key when no title exists.
 *
 * @param entries - The available spec entries to search
 * @param key - The question key to look up
 * @returns The matching question title, or the input key when no title exists
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the matching question, or the input aKey when no label exists.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The matching answer label, or the input aKey when no label exists
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the matching answer, or undefined when no answer matches.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The matching WAF impact scores, or undefined when no matching answer is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the matching answer, or undefined when no answer matches.
 *
 * @param entries - The available spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The matching WAF baseline scores, or undefined when no matching answer is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
