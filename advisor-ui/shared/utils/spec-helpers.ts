import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry with a matching key derived from its path.
 *
 * @param entries - The list of spec entries to search
 * @param key - The key to match against each entry path
 * @returns The matching entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the matching spec entry.
 *
 * @param entries - The list of spec entries to search
 * @param key - The question key to match against each entry path
 * @returns The question title, or the key when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the specified question and answer keys.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match against each entry path
 * @param aKey - The answer key to match within the question answers
 * @returns The answer label, or the answer key when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact score for the specified question and answer keys.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match against each entry path
 * @param aKey - The answer key to match within the question answers
 * @returns The WAF impact score, or undefined when no matching answer exists
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline score for the specified question and answer keys.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match against each entry path
 * @param aKey - The answer key to match within the question answers
 * @returns The WAF baseline score, or undefined when no matching answer exists
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
