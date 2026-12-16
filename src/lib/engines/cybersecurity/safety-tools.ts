export interface PasswordAnalysis {
  length: number
  poolSize: number
  entropyBits: number
  strength: 'Weak' | 'Moderate' | 'Strong' | 'Very Strong'
  checks: {
    hasLower: boolean
    hasUpper: boolean
    hasDigit: boolean
    hasSymbol: boolean
    isLongEnough: boolean
    avoidsCommonPattern: boolean
  }
  feedback: string[]
}

export interface PhishingScenario {
  id: string
  channel: 'Email' | 'SMS'
  sender: string
  subject: string
  body: string
  linkPreview: string
  isPhishing: boolean
  clues: string[]
  explanation: string
}

const COMMON_WEAK_PATTERNS = ['password', '1234', 'qwerty', 'admin', 'letmein', 'iloveyou', '0000']

export function analyzePasswordEntropy(sample: string): PasswordAnalysis {
  const length = sample.length
  const hasLower = /[a-z]/.test(sample)
  const hasUpper = /[A-Z]/.test(sample)
  const hasDigit = /\d/.test(sample)
  const hasSymbol = /[^a-zA-Z0-9]/.test(sample)
  const isLongEnough = length >= 12

  const lowered = sample.toLowerCase()
  const avoidsCommonPattern =
    length > 0 && !COMMON_WEAK_PATTERNS.some((pat) => lowered.includes(pat))

  let poolSize = 0
  if (hasLower) poolSize += 26
  if (hasUpper) poolSize += 26
  if (hasDigit) poolSize += 10
  if (hasSymbol) poolSize += 32

  const rawEntropy = length > 0 && poolSize > 0 ? length * Math.log2(poolSize) : 0
  const adjustedEntropy = avoidsCommonPattern ? rawEntropy : Math.min(rawEntropy, 24)
  const entropyBits = Math.round(adjustedEntropy * 10) / 10

  let strength: PasswordAnalysis['strength'] = 'Weak'
  if (entropyBits >= 75) strength = 'Very Strong'
  else if (entropyBits >= 55) strength = 'Strong'
  else if (entropyBits >= 36) strength = 'Moderate'

  const feedback: string[] = []
  if (length === 0) {
    feedback.push('Type a sample password or 4-word passphrase above (never enter your real password).')
  } else {
    if (!isLongEnough) {
      feedback.push('Increase length to at least 12–16 characters - length grows security exponentially.')
    }
    if (!avoidsCommonPattern) {
      feedback.push('Avoid common sequences or words like "password", "1234", or "qwerty".')
    }
    if (poolSize <= 26) {
      feedback.push('Mixing words with separators, uppercase letters, or numbers expands the character pool.')
    }
    if (feedback.length === 0) {
      feedback.push('Great defensive pattern! Pair unique passphrases like this with Multi-Factor Authentication (MFA).')
    }
  }

  return {
    length,
    poolSize,
    entropyBits,
    strength,
    checks: {
      hasLower,
      hasUpper,
      hasDigit,
      hasSymbol,
      isLongEnough,
      avoidsCommonPattern,
    },
    feedback,
  }
}

export function caesarCipher(
  text: string,
  shift: number,
  mode: 'encrypt' | 'decrypt' = 'encrypt'
): string {
  const normalizedShift = (((mode === 'encrypt' ? shift : -shift) % 26) + 26) % 26
  return text
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0)
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + normalizedShift) % 26) + 65)
      }
      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + normalizedShift) % 26) + 97)
      }
      return ch
    })
    .join('')
}

export const PHISHING_SCENARIOS: PhishingScenario[] = [
  {
    id: 'phish-1',
    channel: 'SMS',
    sender: 'ALERT-BANK-991',
    subject: 'URGENT: Account Suspended in 10 Minutes',
    body: 'Dear Customer, your ATM card has been blocked. Click immediately to enter your BVN and 4-digit PIN or lose access permanently.',
    linkPreview: 'http://firstbank-verify-login.secure-update-ng.net/pin',
    isPhishing: true,
    clues: [
      'Artificial urgency ("10 minutes" / "lose access permanently")',
      'Asks for a 4-digit PIN via an unencrypted HTTP link',
      'Look-alike domain (`secure-update-ng.net` is not an official bank domain)',
    ],
    explanation:
      'Phishing! Legitimate banks never demand your PIN via SMS links or threaten instant permanent closure.',
  },
  {
    id: 'phish-2',
    channel: 'Email',
    sender: 'library@unilag.edu.ng',
    subject: 'Reminder: Book Due on Friday',
    body: 'Hello Student, your borrowed copy of "Introduction to Algorithms" is due on Friday. You may renew it in person at the library desk or through the official campus portal.',
    linkPreview: 'No external password link - instructs you to use the official portal directly',
    isPhishing: false,
    clues: [
      'Matches expected institutional domain (`.edu.ng`)',
      'Does not ask for passwords, PINs, or urgent payments',
      'Directs you to renew in person or via the official portal',
    ],
    explanation:
      'Legitimate reminder! Notice the calm tone, matching institutional domain, and zero requests for secret credentials.',
  },
  {
    id: 'phish-3',
    channel: 'Email',
    sender: 'scholarships@prize-winner-2026.xyz',
    subject: 'CONGRATULATIONS!! You Won ₦2,500,000 Grant!',
    body: 'You were randomly selected for an international student laptop grant! Pay a ₦15,000 processing fee and send your email password within 1 hour to claim.',
    linkPreview: 'https://claim-student-grant-fast.xyz/login',
    isPhishing: true,
    clues: [
      'Too-good-to-be-true prize you never applied for',
      'Requests an upfront "processing fee" AND your email password',
      'Suspicious `.xyz` sender domain with urgent 1-hour deadline',
    ],
    explanation:
      'Phishing & advance-fee scam! Real scholarships never ask for your email password or an upfront fee to release a grant.',
  },
  {
    id: 'phish-4',
    channel: 'Email',
    sender: 'noreply@github.com',
    subject: 'New sign-in from Chrome on Windows',
    body: 'A new sign-in to your account occurred today. If this was you, no action is needed. If not, visit github.com/settings/security directly in your browser to change your password.',
    linkPreview: 'https://github.com/settings/security',
    isPhishing: false,
    clues: [
      'Official verified domain (`github.com`)',
      'No panic or demand to reply with secrets',
      'Tells you no action is needed if you recognise the sign-in',
    ],
    explanation:
      'Legitimate security alert! Even so, a great habit is always navigating to the site directly rather than clicking email links.',
  },
]
