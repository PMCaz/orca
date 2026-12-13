/**
 * English a host builds for another device to show (a phone or a paired desktop). Hosts never
 * localize it: the reader translates by code and falls back to this English, so a host of any
 * version shows the right sentence.
 */
export const HOST_COPY = {
  transcriptUnavailable: 'Transcript unavailable',
  mcpServerRemoved: 'Orca removed this server. Your next message restarts the chat without it.',
  claudeUnrenderableContent: 'Claude sent content Orca cannot display yet',
  commandNotStarted: 'The command has not started yet.',
  piDialogTooLarge:
    'Pi requested a dialog that was too large or exceeded the open dialog limit, so Orca cancelled it.',
  skillSourceRepo: 'Repo {{name}}',
  skillSourceClaudePlugin: 'Claude plugin {{plugin}}',
  skillSourceAntigravityPlugin: 'Antigravity plugin {{plugin}}',
  skillSourceClaudePlugins: 'Claude plugins'
} as const

export type HostCopyCode = keyof typeof HOST_COPY

/** Orca's fixed status-row sentences, matched only on the rows that carry them. */
export type HostCopyStatusRowCode = Extract<
  HostCopyCode,
  'claudeUnrenderableContent' | 'piDialogTooLarge'
>

/** Which fixed sentence a status row shows: Claude's unrenderable-content fallback row (it keeps
 *  the provider frame) or Pi's cancelled-dialog warning. Any other row is shown as the host wrote it. */
export function hostCopyStatusRowCode(row: {
  text: string
  tone?: string
  providerFrame?: unknown
}): HostCopyStatusRowCode | null {
  if (row.providerFrame !== undefined && row.text === HOST_COPY.claudeUnrenderableContent) {
    return 'claudeUnrenderableContent'
  }
  return row.tone === 'warning' &&
    row.providerFrame === undefined &&
    row.text === HOST_COPY.piDialogTooLarge
    ? 'piDialogTooLarge'
    : null
}

export type SkillSourceLabelCode = Extract<HostCopyCode, `skillSource${string}`>

/** A skill source label: English for every reader, plus the code and params newer readers translate. */
export function skillSourceLabel(
  code: SkillSourceLabelCode,
  params: Record<string, string> = {}
): { label: string; labelCode: SkillSourceLabelCode; labelParams?: Record<string, string> } {
  const label = HOST_COPY[code].replace(
    /\{\{(\w+)\}\}/g,
    (slot, name: string) => params[name] ?? slot
  )
  return Object.keys(params).length > 0
    ? { label, labelCode: code, labelParams: params }
    : { label, labelCode: code }
}
