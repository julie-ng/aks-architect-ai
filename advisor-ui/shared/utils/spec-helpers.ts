import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry whose path ends with the provided key.
 *
 * @param entries - Spec entries to search
 * @param key - Spec entry path segment to match
 * @returns The matching entry, or undefined when no match is found
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the provided key.
 *
 * @param entries - Spec entries to search
 * @param key - Question key to match
 * @returns The question title, or the key when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the provided question and answer keys.
 *
 * @param entries - Spec entries to search
 * @param qKey - Question key to match
 * @param aKey - Answer key to match
 * @returns The answer label, or the answer key when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the provided question and answer keys.
 *
 * @param entries - Spec entries to search
 * @param qKey - Question key to match
 * @param aKey - Answer key to match
 * @returns The WAF impact scores, or undefined when no scores are available
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the provided question and answer keys.
 *
 * @param entries - Spec entries to search
 * @param qKey - Question key to match
 * @param aKey - Answer key to match
 * @returns The WAF baseline scores, or undefined when no scores are available
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
