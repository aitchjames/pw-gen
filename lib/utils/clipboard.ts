import type { ClipboardResult } from '@/lib/types'

/**
 * Copies text to clipboard with error handling
 * 
 * @param text - Text to copy
 * @returns Result object with success status and message
 */
export async function copyToClipboard(text: string): Promise<ClipboardResult> {
  if (!text) {
    return {
      success: false,
      message: 'No text to copy',
    }
  }

  try {
    await navigator.clipboard.writeText(text)
    return {
      success: true,
      message: 'Copied',
    }
  } catch (error) {
    // Fallback for older browsers
    try {
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)

      return {
        success: true,
        message: 'Copied',
      }
    } catch (fallbackError) {
      return {
        success: false,
        message: 'Copy failed',
      }
    }
  }
}

