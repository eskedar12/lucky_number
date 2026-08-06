const { sequelize, User, Wallet, WalletTransaction } = require('../models');
const walletService = require('../services/wallet.service');

describe('Wallet Service Integration Tests', () => {
  let testUser;

  beforeAll(async () => {
    // Ensure database connection
    await sequelize.authenticate();
  });

  beforeEach(async () => {
    // Create a unique test user for each run
    const uniqueId = Math.random().toString(36).substring(7);
    testUser = await User.create({
      telegram_id: Math.floor(Math.random() * 10000000),
      username: `test_user_${uniqueId}`,
      first_name: 'Test',
      referral_code: uniqueId,
    });
    await Wallet.create({ user_id: testUser.id, balance: 100.00 });
  });

  afterEach(async () => {
    // Cleanup selections, transactions, wallet, and user
    if (testUser) {
      await WalletTransaction.destroy({ where: { user_id: testUser.id } });
      await Wallet.destroy({ where: { user_id: testUser.id } });
      await User.destroy({ where: { id: testUser.id } });
    }
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('should retrieve the correct balance', async () => {
    const balance = await walletService.getBalance(testUser.id);
    expect(Number(balance)).toBe(100.00);
  });

  test('should initiate a pending deposit transaction', async () => {
    const amount = 50.00;
    const tx = await walletService.initiateDeposit(testUser.id, amount);
    expect(tx.user_id).toBe(testUser.id);
    expect(Number(tx.amount)).toBe(amount);
    expect(tx.status).toBe('PENDING');
    expect(tx.type).toBe('DEPOSIT');
  });

  test('should confirm pending deposit and credit the wallet balance', async () => {
    const amount = 50.00;
    const tx = await walletService.initiateDeposit(testUser.id, amount);
    const result = await walletService.confirmDeposit(tx.id);
    
    expect(result.tx.status).toBe('COMPLETED');
    expect(Number(result.wallet.balance)).toBe(150.00);

    const balanceAfter = await walletService.getBalance(testUser.id);
    expect(Number(balanceAfter)).toBe(150.00);
  });

  test('should reject withdrawal if balance is insufficient', async () => {
    const amount = 150.00; // balance is 100.00
    await expect(walletService.initiateWithdrawal(testUser.id, amount)).rejects.toThrow('Insufficient balance');
  });

  test('should allow withdrawal and deduct balance if sufficient', async () => {
    const amount = 40.00;
    const result = await walletService.initiateWithdrawal(testUser.id, amount);
    expect(Number(result.wallet.balance)).toBe(60.00);
    expect(result.tx.status).toBe('PENDING');
    expect(result.tx.type).toBe('WITHDRAW');
  });
});
