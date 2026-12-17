import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Finds the spec entry matching the provided question key.
 *
 * @param entries - The spec entries to search
 * @param key - The question key to match against entry paths
 * @returns The matching spec entry, or undefined if none is found
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the given key.
 *
 * @param entries - The spec entries to search
 * @param key - The question key to match against entry paths
 * @returns The question title, or the key if no title is defined
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the provided question and answer keys.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match against entry paths
 * @param aKey - The answer key to match against answer options
 * @returns The answer label, or the answer key if no label is defined
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the Well-Architected Framework impact scores for the selection.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match against entry paths
 * @param aKey - The answer key to match against answer options
 * @returns The WAF impact scores, or undefined if none are defined
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the Well-Architected Framework baseline scores for the selection.
 *
 * @param entries - The spec entries to search
 * @param qKey - The question key to match against entry paths
 * @param aKey - The answer key to match against answer options
 * @returns The WAF baseline scores, or undefined if none are defined
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
