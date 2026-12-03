import { describe, expect, it } from 'vitest';
import {
  decryptBackupEnvelope,
  encryptBackupText,
  isWebCryptoAvailable,
} from '@/lib/cryptoBackup';

describe('AES-256-GCM encrypted backup', () => {
  it('encrypts and decrypts JSON payloads cleanly with PBKDF2 + AES-GCM', async () => {
    expect(isWebCryptoAvailable()).toBe(true);

    const payload = JSON.stringify({
      schemaVersion: 1,
      exportedAt: '2026-12-03T12:00:00.000Z',
      appName: 'protocol-0',
      notes: 'Test română ăîâșț',
    });

    const envelope1 = await encryptBackupText(payload, 'parola-sigura-123');
    const envelope2 = await encryptBackupText(payload, 'parola-sigura-123');

    expect(envelope1.format).toBe('protocol0-encrypted-v1');
    expect(envelope1.cipher).toBe('AES-GCM-256');
    expect(envelope1.kdf).toBe('PBKDF2-SHA256');
    expect(envelope1.salt).not.toBe(envelope2.salt);
    expect(envelope1.iv).not.toBe(envelope2.iv);

    const decrypted = await decryptBackupEnvelope(envelope1, 'parola-sigura-123');
    expect(decrypted).toBe(payload);
  });

  it('rejects wrong password and tampered ciphertext', async () => {
    const envelope = await encryptBackupText('{"secret":true}', 'correct-passphrase');

    await expect(decryptBackupEnvelope(envelope, 'wrong-passphrase')).rejects.toThrow();

    const tampered = {
      ...envelope,
      ciphertext: `${envelope.ciphertext.slice(0, -2)}AA`,
    };
    await expect(decryptBackupEnvelope(tampered, 'correct-passphrase')).rejects.toThrow();
  });
});
