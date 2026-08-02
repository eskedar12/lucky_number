const crypto = require('crypto');

/**
 * Generates a fresh server seed and its published hash. The hash is shown to
 * players before the room opens for selection, committing the server to a
 * value it cannot later change (Section 5.5).
 */
function generateServerSeed() {
  const serverSeed = crypto.randomBytes(32).toString('hex');
  const serverSeedHash = crypto.createHash('sha256').update(serverSeed).digest('hex');
  return { serverSeed, serverSeedHash };
}

/**
 * Deterministically derives the winning number from the combined seed via
 * HMAC-SHA256, per Section 5.5. Given the same inputs this always produces
 * the same output, so any party can recompute and verify the result once the
 * server seed is revealed.
 *
 * @param {string} serverSeed
 * @param {string} clientSeed - e.g. hash of aggregated player actions, or room id
 * @param {number} min - inclusive lower bound of the number range
 * @param {number} max - inclusive upper bound of the number range
 */
function drawWinningNumber(serverSeed, clientSeed, min, max) {
  const hmac = crypto.createHmac('sha256', serverSeed).update(clientSeed).digest('hex');

  // Use the first 8 hex chars (32 bits) as a uniform integer source
  const intVal = parseInt(hmac.slice(0, 8), 16);
  const range = max - min + 1;
  return min + (intVal % range);
}

/**
 * Lets any party independently verify a completed draw.
 */
function verifyDraw({ serverSeedRevealed, serverSeedHash, clientSeed, min, max, winnerNumber }) {
  const recomputedHash = crypto.createHash('sha256').update(serverSeedRevealed).digest('hex');
  if (recomputedHash !== serverSeedHash) return false;

  const recomputedWinner = drawWinningNumber(serverSeedRevealed, clientSeed, min, max);
  return recomputedWinner === winnerNumber;
}

module.exports = { generateServerSeed, drawWinningNumber, verifyDraw };
