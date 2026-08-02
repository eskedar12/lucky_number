const { sequelize, Referral, Wallet, WalletTransaction } = require('../models');

const REFERRAL_BONUS_AMOUNT = 20.0; // ETB, configurable per business policy

async function recordReferral(referrerId, refereeId) {
  if (referrerId === refereeId) return null;
  const existing = await Referral.findOne({ where: { referee_id: refereeId } });
  if (existing) return existing;

  return Referral.create({ referrer_id: referrerId, referee_id: refereeId });
}

/**
 * FR-USR-05: credits the referral bonus once the referred user completes
 * their qualifying action (e.g. first entry fee paid) — call site is the
 * game selection flow in a production build.
 */
async function creditReferralBonus(refereeId) {
  return sequelize.transaction(async (t) => {
    const referral = await Referral.findOne({
      where: { referee_id: refereeId, bonus_status: 'PENDING' },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    if (!referral) return null;

    const wallet = await Wallet.findOne({
      where: { user_id: referral.referrer_id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    wallet.balance = Number(wallet.balance) + REFERRAL_BONUS_AMOUNT;
    await wallet.save({ transaction: t });

    await WalletTransaction.create({
      user_id: referral.referrer_id,
      type: 'BONUS',
      amount: REFERRAL_BONUS_AMOUNT,
      reference: referral.id,
      status: 'COMPLETED',
    }, { transaction: t });

    referral.bonus_status = 'CREDITED';
    referral.bonus_amount = REFERRAL_BONUS_AMOUNT;
    await referral.save({ transaction: t });

    return referral;
  });
}

module.exports = { recordReferral, creditReferralBonus };
