const { drawWinningNumber, verifyDraw } = require('../utils/random');

describe('Provably Fair Draw RNG Logic', () => {
  const serverSeed = '87d2efd978a3c898b8c2c1c11bf88d22dfb4e9f78328c3bbff04300d8329b35b';
  const clientSeed = 'c4ca4238a0b923820dcc509a6f75849b'; // MD5 of '1' for example
  const min = 1;
  const max = 60;

  test('should deterministically draw the same winning number for the same seeds', () => {
    const result1 = drawWinningNumber(serverSeed, clientSeed, min, max);
    const result2 = drawWinningNumber(serverSeed, clientSeed, min, max);
    expect(result1).toBe(result2);
  });

  test('should draw a winning number within the configured range (min and max inclusive)', () => {
    for (let i = 0; i < 100; i++) {
      const tempServerSeed = Math.random().toString(36);
      const tempClientSeed = Math.random().toString(36);
      const result = drawWinningNumber(tempServerSeed, tempClientSeed, min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
    }
  });

  test('should verify draw successfully given correct inputs', () => {
    const winnerNumber = drawWinningNumber(serverSeed, clientSeed, min, max);
    const serverSeedHash = require('crypto').createHash('sha256').update(serverSeed).digest('hex');

    const isValid = verifyDraw({
      serverSeedRevealed: serverSeed,
      serverSeedHash,
      clientSeed,
      min,
      max,
      winnerNumber,
    });

    expect(isValid).toBe(true);
  });

  test('should fail verification if server seed hash does not match', () => {
    const winnerNumber = drawWinningNumber(serverSeed, clientSeed, min, max);
    const wrongHash = 'wronghash';

    const isValid = verifyDraw({
      serverSeedRevealed: serverSeed,
      serverSeedHash: wrongHash,
      clientSeed,
      min,
      max,
      winnerNumber,
    });

    expect(isValid).toBe(false);
  });

  test('should fail verification if winner number does not match recomputed result', () => {
    const serverSeedHash = require('crypto').createHash('sha256').update(serverSeed).digest('hex');

    const isValid = verifyDraw({
      serverSeedRevealed: serverSeed,
      serverSeedHash,
      clientSeed,
      min,
      max,
      winnerNumber: 99, // incorrect winner
    });

    expect(isValid).toBe(false);
  });
});
