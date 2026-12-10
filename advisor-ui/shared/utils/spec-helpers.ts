import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry whose path key matches the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The key to match against each entry path
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the question title for a spec entry matching the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The key to match against each entry path
 * @returns The question title, or the key when no title is available
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the answer label for a question key and answer key pair.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match within the question
 * @returns The answer label, or the answer key when no match is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF impact scores for a question key and answer key pair.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match within the question
 * @returns The WAF impact scores, or undefined when no match is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF baseline scores for a question key and answer key pair.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match within the question
 * @returns The WAF baseline scores, or undefined when no match is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
