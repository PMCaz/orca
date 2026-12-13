import { HOST_COPY } from '../../../../src/shared/host-copy/host-copy'
import { translate, type Translate } from '../../i18n/mobile-i18n'

/** A host's fixed sentence in the phone's language; any other text is shown as the host sent it. */
export function hostCopyMessageText(message: string, t: Translate = translate): string {
  switch (message) {
    case HOST_COPY.transcriptUnavailable:
      return t('hostCopy.transcriptUnavailable', HOST_COPY.transcriptUnavailable)
    case HOST_COPY.mcpServerRemoved:
      return t('hostCopy.mcpServerRemoved', HOST_COPY.mcpServerRemoved)
    default:
      return message
  }
}

/** A host result's coded sentence in the phone's language; no code or an unknown one keeps the host's English. */
export function hostCopyCodedText(
  code: unknown,
  english: string,
  t: Translate = translate
): string {
  switch (code) {
    case 'gitAmInProgress':
      return t('hostCopy.gitAmInProgress', HOST_COPY.gitAmInProgress)
    case 'noMergeInProgress':
      return t('hostCopy.noMergeInProgress', HOST_COPY.noMergeInProgress)
    default:
      return english
  }
}
