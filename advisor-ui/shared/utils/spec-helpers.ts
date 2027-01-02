import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry whose path key matches the provided key, or
 * undefined when no entry matches.
 *
 * @param entries - The list of spec entries to search
 * @param key - The key to match against the entry path
 * @returns The matching spec entry, or undefined when nothing matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the spec title for a question key, falling back to the key when
 * no title is available.
 *
 * @param entries - The list of spec entries to search
 * @param key - The question key to resolve
 * @returns The question title, or the key when no title is found
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for a question and answer key, falling back to
 * the answer key when no label is available.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to resolve
 * @param aKey - The answer key to resolve
 * @returns The answer label, or the answer key when no label is found
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for a question and answer key, or
 * undefined when no scores are available.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to resolve
 * @param aKey - The answer key to resolve
 * @returns The WAF impact scores, or undefined when no scores match
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for a question and answer key, or
 * undefined when no scores are available.
 *
 * @param entries - The list of spec entries to search
 * @param qKey - The question key to resolve
 * @param aKey - The answer key to resolve
 * @returns The WAF baseline scores, or undefined when no scores match
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
