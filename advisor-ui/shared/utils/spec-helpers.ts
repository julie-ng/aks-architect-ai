import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry whose path key matches the provided key.
 *
 * @param entries - The list of spec entries to search
 * @param key - The path key to match
 * @returns The matching spec entry, or undefined when no entry matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Gets the title for a spec entry's question.
 *
 * @param entries - The list of spec entries to search
 * @param key - The path key for the question
 * @returns The spec title, or the key when no title is available
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Gets the label for a specific answer option in a spec entry.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The path key for the question
 * @param aKey - The key for the answer option
 * @returns The answer label, or the answer key when no label is available
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Gets the WAF impact scores for a specific answer option.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The path key for the question
 * @param aKey - The key for the answer option
 * @returns The answer WAF impact scores, or undefined when they are missing
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Gets the WAF baseline scores for a specific answer option.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The path key for the question
 * @param aKey - The key for the answer option
 * @returns The answer WAF baseline scores, or undefined when they are missing
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
