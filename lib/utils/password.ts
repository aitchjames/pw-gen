import { PASSWORD_CHARSETS, PASSWORD_CONFIG } from '@/lib/constants'
import type { PasswordOptions, PasswordResult } from '@/lib/types'

/**
 * Generates a cryptographically secure random integer in the range [0, max)
 * Uses rejection sampling to avoid modulo bias
 * 
 * @param max - Maximum value (exclusive)
 * @returns Random integer in range [0, max)
 * @throws {RangeError} If max is invalid
 */
export function secureRandomIndex(max: number): number {
  if (max <= 0 || max > 2 ** 32) {
    throw new RangeError(`Invalid max value: ${max}. Must be between 1 and 2^32`)
  }

  const arr = new Uint32Array(1)
  const limit = Math.floor(0x100000000 / max) * max // 2^32

  let randomValue: number
  do {
    crypto.getRandomValues(arr)
    randomValue = arr[0]
  } while (randomValue >= limit)

  return randomValue % max
}

/**
 * Generates a secure password in grouped format (e.g., xxxxxx-xxxxxx-xxxxxx)
 * 
 * Constraints:
 * - Maximum of MAX_NUMBERS digits per password
 * - Maximum of MAX_CONSECUTIVE_NUMBERS consecutive digits
 * - Uses unambiguous character set (excludes 0, l, I, O)
 * 
 * @param options - Password generation options
 * @returns Generated password and its groups
 */
export function generateGroupedPassword(
  options: PasswordOptions = {}
): PasswordResult {
  const {
    groupLength = PASSWORD_CONFIG.GROUP_LENGTH,
    groups = PASSWORD_CONFIG.GROUPS,
    separator = PASSWORD_CONFIG.SEPARATOR,
  } = options

  const totalChars = groupLength * groups
  let numbersUsed = 0
  let consecutiveNumbers = 0
  let password = ''

  for (let i = 0; i < totalChars; i++) {
    const remainingChars = totalChars - i - 1
    const remainingNumberSlots = PASSWORD_CONFIG.MAX_NUMBERS - numbersUsed

    // Check if we must use a number to avoid running out of slots
    const mustUseNumber =
      remainingNumberSlots > 0 && remainingNumberSlots > remainingChars

    // Break consecutive number sequence if needed
    if (
      consecutiveNumbers >= PASSWORD_CONFIG.MAX_CONSECUTIVE_NUMBERS &&
      mustUseNumber
    ) {
      password +=
        PASSWORD_CHARSETS.LETTERS[
          secureRandomIndex(PASSWORD_CHARSETS.LETTERS.length)
        ]
      consecutiveNumbers = 0
      continue
    }

    const canUseNumber =
      consecutiveNumbers < PASSWORD_CONFIG.MAX_CONSECUTIVE_NUMBERS &&
      remainingNumberSlots > 0

    let useNumber = false
    if (canUseNumber) {
      useNumber = mustUseNumber || secureRandomIndex(2) === 0
    }

    if (useNumber) {
      password +=
        PASSWORD_CHARSETS.NUMBERS[
          secureRandomIndex(PASSWORD_CHARSETS.NUMBERS.length)
        ]
      numbersUsed++
      consecutiveNumbers++
    } else {
      password +=
        PASSWORD_CHARSETS.LETTERS[
          secureRandomIndex(PASSWORD_CHARSETS.LETTERS.length)
        ]
      consecutiveNumbers = 0
    }
  }

  // Split into groups
  const passwordGroups: string[] = []
  for (let g = 0; g < groups; g++) {
    passwordGroups.push(
      password.slice(g * groupLength, (g + 1) * groupLength)
    )
  }

  return {
    password: passwordGroups.join(separator),
    groups: passwordGroups,
  }
}

