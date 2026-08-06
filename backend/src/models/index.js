const { sequelize } = require('../config/database');

const User = require('./user.model');
const Game = require('./game.model');
const GameCard = require('./gameCard.model');
const GameSelection = require('./gameSelection.model');
const Wallet = require('./wallet.model');
const WalletTransaction = require('./walletTransaction.model');
const Referral = require('./referral.model');
const Notification = require('./notification.model');
const Announcement = require('./announcement.model');
const AdminUser = require('./adminUser.model');
const AuditLog = require('./auditLog.model');

// users (1) — (1) wallets
User.hasOne(Wallet, { foreignKey: 'user_id', as: 'wallet' });
Wallet.belongsTo(User, { foreignKey: 'user_id' });

// users (1) — (N) wallet_transactions
User.hasMany(WalletTransaction, { foreignKey: 'user_id', as: 'transactions' });
WalletTransaction.belongsTo(User, { foreignKey: 'user_id' });

// games (1) — (N) game_cards
Game.hasMany(GameCard, { foreignKey: 'game_id', as: 'cards' });
GameCard.belongsTo(Game, { foreignKey: 'game_id' });

// games (1) — (N) game_selections
Game.hasMany(GameSelection, { foreignKey: 'game_id', as: 'selections' });
GameSelection.belongsTo(Game, { foreignKey: 'game_id' });

// users (1) — (N) game_selections
User.hasMany(GameSelection, { foreignKey: 'user_id', as: 'selections' });
GameSelection.belongsTo(User, { foreignKey: 'user_id' });

// game_cards (1) — (1) game_selections
GameCard.hasOne(GameSelection, { foreignKey: 'card_id', as: 'selection' });
GameSelection.belongsTo(GameCard, { foreignKey: 'card_id' });

// referrals
User.hasMany(Referral, { foreignKey: 'referrer_id', as: 'referralsMade' });
User.hasOne(Referral, { foreignKey: 'referee_id', as: 'referralReceived' });

// notifications
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

// audit logs
AdminUser.hasMany(AuditLog, { foreignKey: 'actor_id', as: 'auditLogs' });
AuditLog.belongsTo(AdminUser, { foreignKey: 'actor_id' });

module.exports = {
  sequelize,
  User,
  Announcement,
  Game,
  GameCard,
  GameSelection,
  Wallet,
  WalletTransaction,
  Referral,
  Notification,
  AdminUser,
  AuditLog,
};
