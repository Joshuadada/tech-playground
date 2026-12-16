import { describe, it, expect } from 'vitest'
import { analyzePasswordEntropy, caesarCipher, PHISHING_SCENARIOS } from './safety-tools'

describe('Cybersecurity Educational Safety Tools', () => {
  it('scores short common passwords as Weak and long passphrases as Very Strong', () => {
    const weak = analyzePasswordEntropy('password1234')
    expect(weak.strength).toBe('Weak')
    expect(weak.checks.avoidsCommonPattern).toBe(false)

    const strong = analyzePasswordEntropy('Copper-Baobab-Lantern-74!')
    expect(strong.strength).toBe('Very Strong')
    expect(strong.entropyBits).toBeGreaterThan(75)
  })

  it('encrypts and decrypts text cleanly with Caesar cipher while preserving punctuation', () => {
    const plain = 'Hello Tech Playground 2026!'
    const encrypted = caesarCipher(plain, 7, 'encrypt')
    expect(encrypted).not.toBe(plain)
    expect(encrypted).toContain('2026!')

    const decrypted = caesarCipher(encrypted, 7, 'decrypt')
    expect(decrypted).toBe(plain)
  })

  it('provides balanced phishing and legitimate educational scenarios', () => {
    const phishingCount = PHISHING_SCENARIOS.filter((s) => s.isPhishing).length
    const legitCount = PHISHING_SCENARIOS.filter((s) => !s.isPhishing).length
    expect(phishingCount).toBeGreaterThanOrEqual(2)
    expect(legitCount).toBeGreaterThanOrEqual(2)
  })
})
