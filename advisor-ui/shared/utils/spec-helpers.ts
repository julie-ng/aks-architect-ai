import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the first spec entry whose path ends with the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The question or requirement key to match
 * @returns The matching spec entry or undefined when nothing matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the spec title for the provided question key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The question or requirement key to match
 * @returns The spec title or the key itself when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for a question and answer key pair.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question or requirement key to match
 * @param aKey - The answer key to match
 * @returns The answer label or the answer key itself when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the selected answer.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question or requirement key to match
 * @param aKey - The answer key to match
 * @returns The WAF impact scores or undefined when none are found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the selected answer.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question or requirement key to match
 * @param aKey - The answer key to match
 * @returns The WAF baseline scores or undefined when none are found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
