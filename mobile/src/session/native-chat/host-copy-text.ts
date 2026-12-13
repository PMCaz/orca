import { HOST_COPY, hostCopyStatusRowCode } from '../../../../src/shared/host-copy/host-copy'
import { translate, type Translate } from '../../i18n/mobile-i18n'

/** A host's fixed sentence in the phone's language; any other text is shown as the host sent it. */
export function hostCopyMessageText(message: string, t: Translate = translate): string {
  switch (message) {
    case HOST_COPY.transcriptUnavailable:
      return t('hostCopy.transcriptUnavailable', HOST_COPY.transcriptUnavailable)
    case HOST_COPY.mcpServerRemoved:
      return t('hostCopy.mcpServerRemoved', HOST_COPY.mcpServerRemoved)
    case HOST_COPY.commandNotStarted:
      return t('hostCopy.commandNotStarted', HOST_COPY.commandNotStarted)
    default:
      return message
  }
}

/** A status row's fixed sentence in the UI language; null for any other row, which keeps the host's text. */
export function hostCopyStatusRowText(
  row: { text: string; tone?: string; providerFrame?: unknown },
  t: Translate = translate
): string | null {
  switch (hostCopyStatusRowCode(row)) {
    case 'claudeUnrenderableContent':
      return t('hostCopy.claudeUnrenderableContent', HOST_COPY.claudeUnrenderableContent)
    case 'piDialogTooLarge':
      return t('hostCopy.piDialogTooLarge', HOST_COPY.piDialogTooLarge)
    case null:
      return null
  }
}
