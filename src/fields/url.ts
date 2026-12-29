/** Accept empty values and http(s) links only, so a stored link can never run a script. */
export const validateUrl = (value: unknown): true | string => {
  if (value === null || value === undefined || value === '') return true
  try {
    const { protocol } = new URL(String(value))
    if (protocol === 'https:' || protocol === 'http:') return true
  } catch {
    // falls through to the message below
  }
  return 'Enter a full link that starts with https://'
}
