import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry whose path key matches the provided key.
 *
 * @param entries - The spec entries to search
 * @param key - The key to match against the entry path
 * @returns The matching spec entry, or undefined when no match is found
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the spec question title for a given key.
 *
 * @param entries - The spec entries to search
 * @param key - The question key to match
 * @returns The spec title, or the key when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the label for a specific answer option.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The answer label, or the answer key when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for a specific answer option.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The WAF impact scores, or undefined when no match is found
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for a specific answer option.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match
 * @param aKey - The answer key to match
 * @returns The WAF baseline scores, or undefined when no match is found
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
