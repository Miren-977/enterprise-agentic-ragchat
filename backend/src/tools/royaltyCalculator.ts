// Tool Layer
// Royalty Calculator:
// Perform deterministic royalty commission calculations.

export interface RoyaltyCalculation {
  grossRoyalties: number;
  commissionRate: number;
  commissionAmount: number;
  netRoyalties: number;
}

export function calculateRoyalties(
  grossRoyalties: number,
  commissionRate: number
): RoyaltyCalculation {

  // Validate input parameters.
  if (!Number.isFinite(grossRoyalties) || grossRoyalties < 0) {
    throw new Error('Invalid gross royalty amount.');
  }

  if (
    !Number.isFinite(commissionRate) ||
    commissionRate < 0 ||
    commissionRate > 100
  ) {
    throw new Error('Invalid commission rate.');
  }

  // Calculate commission and net royalties.
  const commissionAmount =
    Math.round(grossRoyalties * commissionRate) / 100;

  const netRoyalties =
    Math.round((grossRoyalties - commissionAmount) * 100) / 100;

  return {
    grossRoyalties,
    commissionRate,
    commissionAmount,
    netRoyalties
  };
}