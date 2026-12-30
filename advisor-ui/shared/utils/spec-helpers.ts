import type { SpecEntry, WafPillarScores } from '~~/shared/types/spec'

/**
 * Returns the spec entry whose path key matches the provided key.
 *
 * @param entries - List of spec entries to search
 * @param key - Key to match against the entry path suffix
 * @returns The matching spec entry, or undefined when none matches
 */
export function findSpecEntryByKey (entries: SpecEntry[], key: string): SpecEntry | undefined {
  return entries.find(e => e.path.split('/').pop() === key)
}

/**
 * Returns the question title for the matching spec key.
 *
 * @param entries - List of spec entries to search
 * @param key - Key to match against the entry path suffix
 * @returns The question title, or the key when none matches
 */
export function getQuestionTitle (entries: SpecEntry[], key: string): string {
  return findSpecEntryByKey(entries, key)?.spec?.title ?? key
}

/**
 * Returns the answer label for the matching question and answer keys.
 *
 * @param entries - List of spec entries to search
 * @param qKey - Question key to match against the entry path suffix
 * @param aKey - Answer key to match against the question answers
 * @returns The answer label, or the answer key when none matches
 */
export function getAnswerLabel (entries: SpecEntry[], qKey: string, aKey: string): string {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.label ?? aKey
}

/**
 * Returns the WAF impact scores for the matching question and answer keys.
 *
 * @param entries - List of spec entries to search
 * @param qKey - Question key to match against the entry path suffix
 * @param aKey - Answer key to match against the question answers
 * @returns The WAF impact scores, or undefined when none matches
 */
export function getWafImpact (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_impact
}

/**
 * Returns the WAF baseline scores for the matching question and answer keys.
 *
 * @param entries - List of spec entries to search
 * @param qKey - Question key to match against the entry path suffix
 * @param aKey - Answer key to match against the question answers
 * @returns The WAF baseline scores, or undefined when none matches
 */
export function getWafBaseline (entries: SpecEntry[], qKey: string, aKey: string): WafPillarScores | undefined {
  const spec = findSpecEntryByKey(entries, qKey)?.spec
  return spec?.answers.find(a => a.key === aKey)?.waf_baseline
}
